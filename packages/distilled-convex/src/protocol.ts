import type * as API from "@distilled.cloud/core/api";
import type { API_ERRORS, ConfigError } from "@distilled.cloud/core/errors";
import { makeRestProtocol } from "@distilled.cloud/core/protocol-rest";
import * as Effect from "effect/Effect";
import type * as Layer from "effect/Layer";
import type * as HttpClient from "effect/unstable/http/HttpClient";
import type * as HttpClientError from "effect/unstable/http/HttpClientError";
import {
  Credentials,
  formatHeaders,
  type ConvexCredentials,
} from "./credentials.ts";
import { ConvexApiError } from "./errors.ts";

export type ConvexOpError =
  | InstanceType<(typeof API_ERRORS)[number]>
  | ConvexApiError
  | ConfigError
  | HttpClientError.HttpClientError;

export type ConvexOpContext = Credentials | HttpClient.HttpClient;

export const ConvexProtocol: Layer.Layer<API.Protocol> =
  makeRestProtocol<ConvexCredentials>({
    credentials: Effect.gen(function* () {
      const resolve = yield* Credentials;
      return yield* resolve;
    }),
    baseUrl: (credentials) => credentials.apiBaseUrl,
    headers: formatHeaders,
    unknownError: ({ status, message, body }) =>
      new ConvexApiError({ status, message, body }),
  });
