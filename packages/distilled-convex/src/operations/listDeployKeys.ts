import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { ConvexApiError } from "../errors.ts";

// Input Schema
export interface ListDeployKeysInput {
  deployment_name: string;
}
export const ListDeployKeysInput = /*@__PURE__*/ Schema.Struct({
  deployment_name: Schema.String.pipe(T.PathParam()),
}).pipe(
  T.Http({
    method: "GET",
    path: "/deployments/{deployment_name}/list_deploy_keys",
  }),
) as unknown as Schema.Codec<ListDeployKeysInput>;

// Output Schema
export type ListDeployKeysOutput = ReadonlyArray<{
  id: number;
  name: string;
  creationTime: number;
  lastUsedTime?: number | null;
  expiresAt?: number | null;
  creator?: number | null;
  managedBy?: "vercel" | { oauthApp: string } | null;
  allowedActions: ReadonlyArray<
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
}>;
export const ListDeployKeysOutput = /*@__PURE__*/ Schema.Array(
  Schema.Struct({
    id: Schema.Number,
    name: Schema.String,
    creationTime: Schema.Number,
    lastUsedTime: Schema.optional(Schema.NullOr(Schema.Number)),
    expiresAt: Schema.optional(Schema.NullOr(Schema.Number)),
    creator: Schema.optional(Schema.NullOr(Schema.Number)),
    managedBy: Schema.optional(
      Schema.NullOr(
        Schema.Union([
          Schema.Literals(["vercel"]),
          Schema.Struct({
            oauthApp: Schema.String,
          }),
        ]),
      ),
    ),
    allowedActions: Schema.Array(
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
  }),
) as unknown as Schema.Codec<ListDeployKeysOutput>;

// The operation
/**
 * List deploy keys
 *
 * Lists all deploy keys for the specified deployment.
 *
 * @param deployment_name - Deployment name
 */
export const listDeployKeys = /*@__PURE__*/ API.make(() => ({
  inputSchema: ListDeployKeysInput,
  outputSchema: ListDeployKeysOutput,
  errors: [ConvexApiError] as const,
}));
