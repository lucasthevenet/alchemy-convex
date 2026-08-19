import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { ConvexApiError } from "../errors.ts";

// Input Schema
export interface ListPersonalAccessTokensInput {
  cursor?: string;
  limit?: number;
}
export const ListPersonalAccessTokensInput = /*@__PURE__*/ Schema.Struct({
  cursor: Schema.optional(Schema.String),
  limit: Schema.optional(Schema.Number),
}).pipe(
  T.Http({ method: "GET", path: "/list_personal_access_tokens" }),
) as unknown as Schema.Codec<ListPersonalAccessTokensInput>;

// Output Schema
export interface ListPersonalAccessTokensOutput {
  items: ReadonlyArray<{
    id: number;
    name: string;
    creationTime: number;
    lastUsedTime?: number | null;
    expiresAt?: number | null;
    ssoTeamId?: number | null;
  }>;
  pagination: { hasMore: boolean; nextCursor?: string | null };
}
export const ListPersonalAccessTokensOutput = /*@__PURE__*/ Schema.Struct({
  items: Schema.Array(
    Schema.Struct({
      id: Schema.Number,
      name: Schema.String,
      creationTime: Schema.Number,
      lastUsedTime: Schema.optional(Schema.NullOr(Schema.Number)),
      expiresAt: Schema.optional(Schema.NullOr(Schema.Number)),
      ssoTeamId: Schema.optional(Schema.NullOr(Schema.Number)),
    }),
  ),
  pagination: Schema.Struct({
    hasMore: Schema.Boolean,
    nextCursor: Schema.optional(Schema.NullOr(Schema.String)),
  }),
}) as unknown as Schema.Codec<ListPersonalAccessTokensOutput>;

// The operation
/**
 * List personal access tokens
 *
 * Lists all personal access tokens for the authenticated user.
 *
 * @param cursor - Cursor for pagination
 * @param limit - Maximum number of tokens to return (default 10, max 100)
 */
export const listPersonalAccessTokens = /*@__PURE__*/ API.makePaginated(() => ({
  inputSchema: ListPersonalAccessTokensInput,
  outputSchema: ListPersonalAccessTokensOutput,
  errors: [ConvexApiError] as const,
  pagination: {
    mode: "cursor",
    inputToken: "cursor",
    outputToken: "pagination.nextCursor",
    items: "items",
  },
}));
