import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { ConvexApiError } from "../errors.ts";

// Input Schema
export interface GetProjectBySlugInput {
  team_id_or_slug: string;
  project_slug: string;
}
export const GetProjectBySlugInput = /*@__PURE__*/ Schema.Struct({
  team_id_or_slug: Schema.String.pipe(T.PathParam()),
  project_slug: Schema.String.pipe(T.PathParam()),
}).pipe(
  T.Http({
    method: "GET",
    path: "/teams/{team_id_or_slug}/projects/{project_slug}",
  }),
) as unknown as Schema.Codec<GetProjectBySlugInput>;

// Output Schema
export interface GetProjectBySlugOutput {
  id: number;
  name: string;
  slug: string;
  teamId: number;
  teamSlug: string;
  createTime: number;
  prodDeploymentName?: string | null;
  devDeploymentName?: string | null;
}
export const GetProjectBySlugOutput = /*@__PURE__*/ Schema.Struct({
  id: Schema.Number,
  name: Schema.String,
  slug: Schema.String,
  teamId: Schema.Number,
  teamSlug: Schema.String,
  createTime: Schema.Number,
  prodDeploymentName: Schema.optional(Schema.NullOr(Schema.String)),
  devDeploymentName: Schema.optional(Schema.NullOr(Schema.String)),
}) as unknown as Schema.Codec<GetProjectBySlugOutput>;

// The operation
/**
 * Get project by slug
 *
 * Get a project by its slug.
 *
 * @param team_id_or_slug - Team ID or slug
 * @param project_slug - Project slug
 */
export const getProjectBySlug = /*@__PURE__*/ API.make(() => ({
  inputSchema: GetProjectBySlugInput,
  outputSchema: GetProjectBySlugOutput,
  errors: [ConvexApiError] as const,
}));
