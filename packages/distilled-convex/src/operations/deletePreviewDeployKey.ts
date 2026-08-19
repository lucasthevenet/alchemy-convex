import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { ConvexApiError } from "../errors.ts";

// Input Schema
export interface DeletePreviewDeployKeyInput {
  project_id: number;
  id: string;
}
export const DeletePreviewDeployKeyInput = /*@__PURE__*/ Schema.Struct({
  project_id: Schema.Number.pipe(T.PathParam()),
  id: Schema.String,
}).pipe(
  T.Http({
    method: "POST",
    path: "/projects/{project_id}/delete_preview_deploy_key",
  }),
) as unknown as Schema.Codec<DeletePreviewDeployKeyInput>;

// Output Schema
export type DeletePreviewDeployKeyOutput = void;
export const DeletePreviewDeployKeyOutput =
  /*@__PURE__*/ Schema.Void as unknown as Schema.Codec<DeletePreviewDeployKeyOutput>;

// The operation
/**
 * Delete preview deploy key
 *
 * Deletes a preview deploy key for the specified project. The `id` in the
 * request body can be the full preview deploy key (with prefix), encoded
 * token, or the name of the preview deploy key.
 *
 * @param project_id - Project ID
 */
export const deletePreviewDeployKey = /*@__PURE__*/ API.make(() => ({
  inputSchema: DeletePreviewDeployKeyInput,
  outputSchema: DeletePreviewDeployKeyOutput,
  errors: [ConvexApiError] as const,
}));
