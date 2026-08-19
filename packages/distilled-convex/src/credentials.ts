import { ConfigError } from "@distilled.cloud/core/errors";
import * as Config from "effect/Config";
import * as Context from "effect/Context";
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
import * as Redacted from "effect/Redacted";

export const DEFAULT_API_BASE_URL = "https://api.convex.dev/v1";

export interface ConvexCredentials {
  readonly accessToken: Redacted.Redacted<string>;
  readonly apiBaseUrl: string;
}

/** Lazily resolved credentials used by every generated operation. */
export class Credentials extends Context.Service<
  Credentials,
  Effect.Effect<ConvexCredentials>
>()("distilled-convex/Credentials") {}

export const formatHeaders = (
  credentials: ConvexCredentials,
): Record<string, string> => ({
  Authorization: `Bearer ${Redacted.value(credentials.accessToken)}`,
});

export const fromToken = (input: {
  readonly accessToken: string | Redacted.Redacted<string>;
  readonly apiBaseUrl?: string;
}): Layer.Layer<Credentials> =>
  Layer.succeed(
    Credentials,
    Effect.succeed({
      accessToken:
        typeof input.accessToken === "string"
          ? Redacted.make(input.accessToken)
          : input.accessToken,
      apiBaseUrl: (input.apiBaseUrl ?? DEFAULT_API_BASE_URL).replace(/\/$/, ""),
    }),
  );

const environmentCredentials = Config.all({
  accessToken: Config.string("CONVEX_ACCESS_TOKEN"),
  apiBaseUrl: Config.string("CONVEX_API_BASE_URL").pipe(
    Config.withDefault(DEFAULT_API_BASE_URL),
  ),
});

export const CredentialsFromEnv = Layer.succeed(
  Credentials,
  environmentCredentials.pipe(
    Effect.map(({ accessToken, apiBaseUrl }) => ({
      accessToken: Redacted.make(accessToken),
      apiBaseUrl: apiBaseUrl.replace(/\/$/, ""),
    })),
    Effect.mapError(
      () =>
        new ConfigError({
          message: "CONVEX_ACCESS_TOKEN is required",
        }),
    ),
    Effect.orDie,
  ),
);
