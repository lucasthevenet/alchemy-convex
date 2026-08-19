import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { ConvexApiError } from "../errors.ts";

// Input Schema
export interface GetProjectByIdInput {
  project_id: number;
}
export const GetProjectByIdInput = /*@__PURE__*/ Schema.Struct({
  project_id: Schema.Number.pipe(T.PathParam()),
}).pipe(
  T.Http({ method: "GET", path: "/projects/{project_id}" }),
) as unknown as Schema.Codec<GetProjectByIdInput>;

// Output Schema
export interface GetProjectByIdOutput {
  id: number;
  name: string;
  slug: string;
  teamId: number;
  teamSlug: string;
  createTime: number;
  prodDeploymentName?: string | null;
  devDeploymentName?: string | null;
}
export const GetProjectByIdOutput = /*@__PURE__*/ Schema.Struct({
  id: Schema.Number,
  name: Schema.String,
  slug: Schema.String,
  teamId: Schema.Number,
  teamSlug: Schema.String,
  createTime: Schema.Number,
  prodDeploymentName: Schema.optional(Schema.NullOr(Schema.String)),
  devDeploymentName: Schema.optional(Schema.NullOr(Schema.String)),
}) as unknown as Schema.Codec<GetProjectByIdOutput>;

// The operation
/**
 * Get project by ID
 *
 * Get a project by its ID.
 *
 * @param project_id - Project ID
 */
export const getProjectById = /*@__PURE__*/ API.make(() => ({
  inputSchema: GetProjectByIdInput,
  outputSchema: GetProjectByIdOutput,
  errors: [ConvexApiError] as const,
}));
