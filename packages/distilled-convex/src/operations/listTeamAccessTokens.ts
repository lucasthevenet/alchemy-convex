import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { ConvexApiError } from "../errors.ts";

// Input Schema
export interface ListTeamAccessTokensInput {
  team_id: number;
  cursor?: string;
  limit?: number;
}
export const ListTeamAccessTokensInput = /*@__PURE__*/ Schema.Struct({
  team_id: Schema.Number.pipe(T.PathParam()),
  cursor: Schema.optional(Schema.String),
  limit: Schema.optional(Schema.Number),
}).pipe(
  T.Http({ method: "GET", path: "/teams/{team_id}/list_access_tokens" }),
) as unknown as Schema.Codec<ListTeamAccessTokensInput>;

// Output Schema
export interface ListTeamAccessTokensOutput {
  items: ReadonlyArray<{
    id: number;
    name: string;
    creationTime: number;
    lastUsedTime?: number | null;
    expiresAt?: number | null;
    creator?: number | null;
  }>;
  pagination: { hasMore: boolean; nextCursor?: string | null };
}
export const ListTeamAccessTokensOutput = /*@__PURE__*/ Schema.Struct({
  items: Schema.Array(
    Schema.Struct({
      id: Schema.Number,
      name: Schema.String,
      creationTime: Schema.Number,
      lastUsedTime: Schema.optional(Schema.NullOr(Schema.Number)),
      expiresAt: Schema.optional(Schema.NullOr(Schema.Number)),
      creator: Schema.optional(Schema.NullOr(Schema.Number)),
    }),
  ),
  pagination: Schema.Struct({
    hasMore: Schema.Boolean,
    nextCursor: Schema.optional(Schema.NullOr(Schema.String)),
  }),
}) as unknown as Schema.Codec<ListTeamAccessTokensOutput>;

// The operation
/**
 * List team access tokens
 *
 * Lists the team access tokens created by the authenticated member for the
 * given team.
 *
 * @param team_id - Team ID
 * @param cursor - Cursor for pagination
 * @param limit - Maximum number of tokens to return (default 10, max 100)
 */
export const listTeamAccessTokens = /*@__PURE__*/ API.makePaginated(() => ({
  inputSchema: ListTeamAccessTokensInput,
  outputSchema: ListTeamAccessTokensOutput,
  errors: [ConvexApiError] as const,
  pagination: {
    mode: "cursor",
    inputToken: "cursor",
    outputToken: "pagination.nextCursor",
    items: "items",
  },
}));
