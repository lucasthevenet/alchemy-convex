import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { ConvexApiError } from "../errors.ts";

// Input Schema
export interface DeleteDeployKeyInput {
  deployment_name: string;
  id: string;
}
export const DeleteDeployKeyInput = /*@__PURE__*/ Schema.Struct({
  deployment_name: Schema.String.pipe(T.PathParam()),
  id: Schema.String,
}).pipe(
  T.Http({
    method: "POST",
    path: "/deployments/{deployment_name}/delete_deploy_key",
  }),
) as unknown as Schema.Codec<DeleteDeployKeyInput>;

// Output Schema
export type DeleteDeployKeyOutput = void;
export const DeleteDeployKeyOutput =
  /*@__PURE__*/ Schema.Void as unknown as Schema.Codec<DeleteDeployKeyOutput>;

// The operation
/**
 * Delete deploy key
 *
 * Deletes a deploy key for the specified deployment. The `id` in the request
 * body can be the full deploy key (with prefix), encoded token, or the name of
 * the deploy key.
 *
 * @param deployment_name - Deployment name
 */
export const deleteDeployKey = /*@__PURE__*/ API.make(() => ({
  inputSchema: DeleteDeployKeyInput,
  outputSchema: DeleteDeployKeyOutput,
  errors: [ConvexApiError] as const,
}));
