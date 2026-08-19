import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { ConvexApiError } from "../errors.ts";

// Input Schema
export interface ListProjectsInput {
  team_id: number;
  cursor?: string;
  limit?: number;
  q?: string;
}
export const ListProjectsInput = /*@__PURE__*/ Schema.Struct({
  team_id: Schema.Number.pipe(T.PathParam()),
  cursor: Schema.optional(Schema.String),
  limit: Schema.optional(Schema.Number),
  q: Schema.optional(Schema.String),
}).pipe(
  T.Http({ method: "GET", path: "/teams/{team_id}/projects" }),
) as unknown as Schema.Codec<ListProjectsInput>;

// Output Schema
export interface ListProjectsOutput {
  items: ReadonlyArray<{
    id: number;
    name: string;
    slug: string;
    teamId: number;
    teamSlug: string;
    createTime: number;
    prodDeploymentName?: string | null;
    devDeploymentName?: string | null;
  }>;
  pagination: { hasMore: boolean; nextCursor?: string | null };
}
export const ListProjectsOutput = /*@__PURE__*/ Schema.Struct({
  items: Schema.Array(
    Schema.Struct({
      id: Schema.Number,
      name: Schema.String,
      slug: Schema.String,
      teamId: Schema.Number,
      teamSlug: Schema.String,
      createTime: Schema.Number,
      prodDeploymentName: Schema.optional(Schema.NullOr(Schema.String)),
      devDeploymentName: Schema.optional(Schema.NullOr(Schema.String)),
    }),
  ),
  pagination: Schema.Struct({
    hasMore: Schema.Boolean,
    nextCursor: Schema.optional(Schema.NullOr(Schema.String)),
  }),
}) as unknown as Schema.Codec<ListProjectsOutput>;

// The operation
/**
 * List projects
 *
 * List a page of projects for a team, ordered by descending project ID. Pass
 * `limit` to set the page size and the `nextCursor` from the previous response
 * as `cursor` to fetch the next page.
 *
 * @param team_id - Team ID
 * @param cursor - Cursor for pagination
 * @param limit - Maximum number of projects to return (1-100, defaults to 100)
 * @param q - Search query to filter projects by name or slug (case-insensitive)
 */
export const listProjects = /*@__PURE__*/ API.makePaginated(() => ({
  inputSchema: ListProjectsInput,
  outputSchema: ListProjectsOutput,
  errors: [ConvexApiError] as const,
  pagination: {
    mode: "cursor",
    inputToken: "cursor",
    outputToken: "pagination.nextCursor",
    items: "items",
  },
}));
