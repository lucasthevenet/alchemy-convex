import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { ConvexApiError } from "../errors.ts";
import { SensitiveOutputString } from "../sensitive.ts";
import * as Redacted from "effect/Redacted";

// Input Schema
export interface CreatePersonalAccessTokenInput {
  name: string;
  expiresAt?: number | null;
}
export const CreatePersonalAccessTokenInput = /*@__PURE__*/ Schema.Struct({
  name: Schema.String,
  expiresAt: Schema.optional(Schema.NullOr(Schema.Number)),
}).pipe(
  T.Http({ method: "POST", path: "/create_personal_access_token" }),
) as unknown as Schema.Codec<CreatePersonalAccessTokenInput>;

// Output Schema
export interface CreatePersonalAccessTokenOutput {
  accessToken: Redacted.Redacted<string>;
}
export const CreatePersonalAccessTokenOutput = /*@__PURE__*/ Schema.Struct({
  accessToken: SensitiveOutputString,
}) as unknown as Schema.Codec<CreatePersonalAccessTokenOutput>;

// The operation
/**
 * Create personal access token
 *
 * Creates a new personal access token for the authenticated user.
 */
export const createPersonalAccessToken = /*@__PURE__*/ API.make(() => ({
  inputSchema: CreatePersonalAccessTokenInput,
  outputSchema: CreatePersonalAccessTokenOutput,
  errors: [ConvexApiError] as const,
}));
