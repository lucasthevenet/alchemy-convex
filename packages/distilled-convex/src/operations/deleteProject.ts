import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { ConvexApiError } from "../errors.ts";

// Input Schema
export interface DeleteProjectInput {
  project_id: number;
}
export const DeleteProjectInput = /*@__PURE__*/ Schema.Struct({
  project_id: Schema.Number.pipe(T.PathParam()),
}).pipe(
  T.Http({ method: "POST", path: "/projects/{project_id}/delete" }),
) as unknown as Schema.Codec<DeleteProjectInput>;

// Output Schema
export type DeleteProjectOutput = void;
export const DeleteProjectOutput =
  /*@__PURE__*/ Schema.Void as unknown as Schema.Codec<DeleteProjectOutput>;

// The operation
/**
 * Delete project
 *
 * Delete a project. Deletes all deployments in the project as well.
 *
 * @param project_id - Project ID
 */
export const deleteProject = /*@__PURE__*/ API.make(() => ({
  inputSchema: DeleteProjectInput,
  outputSchema: DeleteProjectOutput,
  errors: [ConvexApiError] as const,
}));
