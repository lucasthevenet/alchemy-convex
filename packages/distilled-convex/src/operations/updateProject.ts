import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { ConvexApiError } from "../errors.ts";

// Input Schema
export interface UpdateProjectInput {
  project_id: number;
  name?: string | null;
  slug?: string | null;
}
export const UpdateProjectInput = /*@__PURE__*/ Schema.Struct({
  project_id: Schema.Number.pipe(T.PathParam()),
  name: Schema.optional(Schema.NullOr(Schema.String)),
  slug: Schema.optional(Schema.NullOr(Schema.String)),
}).pipe(
  T.Http({ method: "PATCH", path: "/projects/{project_id}" }),
) as unknown as Schema.Codec<UpdateProjectInput>;

// Output Schema
export interface UpdateProjectOutput {
  id: number;
  name: string;
  slug: string;
  teamId: number;
  teamSlug: string;
  createTime: number;
  prodDeploymentName?: string | null;
  devDeploymentName?: string | null;
}
export const UpdateProjectOutput = /*@__PURE__*/ Schema.Struct({
  id: Schema.Number,
  name: Schema.String,
  slug: Schema.String,
  teamId: Schema.Number,
  teamSlug: Schema.String,
  createTime: Schema.Number,
  prodDeploymentName: Schema.optional(Schema.NullOr(Schema.String)),
  devDeploymentName: Schema.optional(Schema.NullOr(Schema.String)),
}) as unknown as Schema.Codec<UpdateProjectOutput>;

// The operation
/**
 * Update project
 *
 * Update a project's name and/or slug. Returns the updated project.
 *
 * @param project_id - Project ID
 */
export const updateProject = /*@__PURE__*/ API.make(() => ({
  inputSchema: UpdateProjectInput,
  outputSchema: UpdateProjectOutput,
  errors: [ConvexApiError] as const,
}));
