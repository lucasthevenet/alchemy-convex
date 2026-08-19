import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { ConvexApiError } from "../errors.ts";

// Input Schema
export interface TransferDeploymentInput {
  deployment_name: string;
  destinationProjectId: number;
}
export const TransferDeploymentInput = /*@__PURE__*/ Schema.Struct({
  deployment_name: Schema.String.pipe(T.PathParam()),
  destinationProjectId: Schema.Number,
}).pipe(
  T.Http({ method: "POST", path: "/deployments/{deployment_name}/transfer" }),
) as unknown as Schema.Codec<TransferDeploymentInput>;

// Output Schema
export type TransferDeploymentOutput = void;
export const TransferDeploymentOutput =
  /*@__PURE__*/ Schema.Void as unknown as Schema.Codec<TransferDeploymentOutput>;

// The operation
/**
 * Transfer deployment
 *
 * Transfer a deployment from its current project to another project within the
 * same team. For production deployments, the caller must be a project admin on
 * both the source and destination projects. For other deployment types, any
 * team member can transfer deployments they created, or project admins can
 * transfer any deployment.
 *
 * @param deployment_name - Deployment Name
 */
export const transferDeployment = /*@__PURE__*/ API.make(() => ({
  inputSchema: TransferDeploymentInput,
  outputSchema: TransferDeploymentOutput,
  errors: [ConvexApiError] as const,
}));
