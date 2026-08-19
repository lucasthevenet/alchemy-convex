import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { ConvexApiError } from "../errors.ts";
import { SensitiveOutputString } from "../sensitive.ts";
import * as Redacted from "effect/Redacted";

// Input Schema
export interface CreateDeployKeyInput {
  deployment_name: string;
  name: string;
  allowedActions?: ReadonlyArray<
    | "deployment:deploy"
    | "deployment:env:view"
    | "deployment:env:write"
    | "deployment:pause"
    | "deployment:unpause"
    | "deployment:logs:view"
    | "deployment:metrics:view"
    | "deployment:integrations:view"
    | "deployment:integrations:write"
    | "deployment:data:view"
    | "deployment:data:write"
    | "deployment:backups:view"
    | "deployment:backups:create"
    | "deployment:backups:download"
    | "deployment:backups:delete"
    | "deployment:backups:import"
    | "deployment:functions:actAsUser"
    | "deployment:functions:runInternalQueries"
    | "deployment:functions:runInternalMutations"
    | "deployment:functions:runInternalActions"
    | "deployment:functions:runTestQuery"
    | "deployment:auditLog:view"
    | "deployment:usageLimits:view"
    | "deployment:usageLimits:write"
    | "deployment:usage:view"
  >;
  expiresAt?: number | null;
}
export const CreateDeployKeyInput = /*@__PURE__*/ Schema.Struct({
  deployment_name: Schema.String.pipe(T.PathParam()),
  name: Schema.String,
  allowedActions: Schema.optional(
    Schema.Array(
      Schema.Literals([
        "deployment:deploy",
        "deployment:env:view",
        "deployment:env:write",
        "deployment:pause",
        "deployment:unpause",
        "deployment:logs:view",
        "deployment:metrics:view",
        "deployment:integrations:view",
        "deployment:integrations:write",
        "deployment:data:view",
        "deployment:data:write",
        "deployment:backups:view",
        "deployment:backups:create",
        "deployment:backups:download",
        "deployment:backups:delete",
        "deployment:backups:import",
        "deployment:functions:actAsUser",
        "deployment:functions:runInternalQueries",
        "deployment:functions:runInternalMutations",
        "deployment:functions:runInternalActions",
        "deployment:functions:runTestQuery",
        "deployment:auditLog:view",
        "deployment:usageLimits:view",
        "deployment:usageLimits:write",
        "deployment:usage:view",
      ]),
    ),
  ),
  expiresAt: Schema.optional(Schema.NullOr(Schema.Number)),
}).pipe(
  T.Http({
    method: "POST",
    path: "/deployments/{deployment_name}/create_deploy_key",
  }),
) as unknown as Schema.Codec<CreateDeployKeyInput>;

// Output Schema
export interface CreateDeployKeyOutput {
  deployKey: Redacted.Redacted<string>;
}
export const CreateDeployKeyOutput = /*@__PURE__*/ Schema.Struct({
  deployKey: SensitiveOutputString,
}) as unknown as Schema.Codec<CreateDeployKeyOutput>;

// The operation
/**
 * Create deploy key
 *
 * Create a deploy key like "dev:happy-animal-123|ey..." which can be
 * used with the Convex CLI to develop against or deploy code.
 * When access to the deployment is granted through an OAuth token this
 * deploy key will use the same OAuth-granted token.
 * When access to the deployment is granted any other way a new token will be
 * created which grants access only to this deployment.
 *
 * @param deployment_name - Deployment name
 */
export const createDeployKey = /*@__PURE__*/ API.make(() => ({
  inputSchema: CreateDeployKeyInput,
  outputSchema: CreateDeployKeyOutput,
  errors: [ConvexApiError] as const,
}));
