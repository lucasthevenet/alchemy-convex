import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { ConvexApiError } from "../errors.ts";

// Input Schema
export interface DeleteDeploymentInput {
  deployment_name: string;
}
export const DeleteDeploymentInput = /*@__PURE__*/ Schema.Struct({
  deployment_name: Schema.String.pipe(T.PathParam()),
}).pipe(
  T.Http({ method: "POST", path: "/deployments/{deployment_name}/delete" }),
) as unknown as Schema.Codec<DeleteDeploymentInput>;

// Output Schema
export type DeleteDeploymentOutput = void;
export const DeleteDeploymentOutput =
  /*@__PURE__*/ Schema.Void as unknown as Schema.Codec<DeleteDeploymentOutput>;

// The operation
/**
 * Delete deployment
 *
 * Delete a deployment. This will delete all data and files in the deployment,
 * so we recommend creating and downloading a backup before calling this
 * endpoint. This does not delete the project itself.
 *
 * @param deployment_name - Deployment Name
 */
export const deleteDeployment = /*@__PURE__*/ API.make(() => ({
  inputSchema: DeleteDeploymentInput,
  outputSchema: DeleteDeploymentOutput,
  errors: [ConvexApiError] as const,
}));
