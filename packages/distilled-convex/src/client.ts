import {
  makeAPI,
  type ApiErrorClass,
  type OperationMethod,
  type PaginatedOperationConfig,
} from "@distilled.cloud/core/client";
import type { PaginationStrategy } from "@distilled.cloud/core/pagination";
import * as Effect from "effect/Effect";
import * as Schema from "effect/Schema";
import * as Stream from "effect/Stream";
import { Credentials, formatHeaders } from "./credentials.ts";
import { ConvexApiError, ConvexParseError } from "./errors.ts";
import { Retry } from "./retry.ts";

const errorMessage = (body: unknown, status: number): string => {
  if (typeof body === "object" && body !== null) {
    const record = body as Record<string, unknown>;
    const nonJsonErrorKey = "_nonJsonError";
    if (typeof record.message === "string") return record.message;
    if (typeof record.error === "string") return record.error;
    if (
      record[nonJsonErrorKey] === true &&
      typeof record.body === "string" &&
      record.body.length > 0
    ) {
      return record.body;
    }
  }
  return `HTTP ${status}`;
};

const matchError = (
  status: number,
  body: unknown,
): Effect.Effect<never, ConvexApiError> =>
  Effect.fail(
    new ConvexApiError({
      status,
      message: errorMessage(body, status),
      body,
    }),
  );

const api = makeAPI<Credentials>({
  credentials: Credentials as any,
  getBaseUrl: (credentials: any) => credentials.apiBaseUrl,
  getAuthHeaders: (credentials: any) => formatHeaders(credentials),
  matchError,
  ParseError: ConvexParseError,
  retry: Retry as any,
});

type PaginatedItem<A> =
  A extends ReadonlyArray<infer Item>
    ? Item
    : A extends { items: ReadonlyArray<infer Item> }
      ? Item
      : A extends { result: ReadonlyArray<infer Item> }
        ? Item
        : A extends { result: { items: ReadonlyArray<infer Item> } }
          ? Item
          : unknown;

type PaginatedOperation<I, A, E> = OperationMethod<I, A, E, Credentials> & {
  readonly pages: (input: I) => Stream.Stream<A, E, Credentials>;
  readonly items: (input: I) => Stream.Stream<PaginatedItem<A>, E, Credentials>;
};

/**
 * Distilled's runtime already supports top-level `items`, while its published
 * conditional type currently covers only arrays and `result.items`. Refine the
 * factory type here so Convex paginated operations retain their item types.
 */
export const API = api as Omit<typeof api, "makePaginated"> & {
  readonly makePaginated: <
    I extends Schema.Top,
    O extends Schema.Top,
    const E extends readonly ApiErrorClass[] = readonly [],
  >(
    configFn: () => PaginatedOperationConfig<I, O, E>,
    paginateFn?: PaginationStrategy,
  ) => PaginatedOperation<
    Schema.Schema.Type<I>,
    Schema.Schema.Type<O>,
    InstanceType<E[number]>
  >;
};
