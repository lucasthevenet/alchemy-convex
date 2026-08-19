import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { ConvexApiError } from "../errors.ts";

// Input Schema
export interface ListPreviewDeployKeysInput {
  project_id: number;
  includeManaged?: boolean;
}
export const ListPreviewDeployKeysInput = /*@__PURE__*/ Schema.Struct({
  project_id: Schema.Number.pipe(T.PathParam()),
  includeManaged: Schema.optional(Schema.Boolean),
}).pipe(
  T.Http({
    method: "GET",
    path: "/projects/{project_id}/list_preview_deploy_keys",
  }),
) as unknown as Schema.Codec<ListPreviewDeployKeysInput>;

// Output Schema
export interface ListPreviewDeployKeysOutput {
  items: ReadonlyArray<{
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
}
export const ListPreviewDeployKeysOutput = /*@__PURE__*/ Schema.Struct({
  items: Schema.Array(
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
  ),
}) as unknown as Schema.Codec<ListPreviewDeployKeysOutput>;

// The operation
/**
 * List preview deploy keys
 *
 * Lists all preview deploy keys for the specified project.
 *
 * @param project_id - Project ID
 * @param includeManaged - If true, include managed preview deploy keys (e.g., created by external
integrations like Vercel) in the response. Defaults to false.
 */
export const listPreviewDeployKeys = /*@__PURE__*/ API.make(() => ({
  inputSchema: ListPreviewDeployKeysInput,
  outputSchema: ListPreviewDeployKeysOutput,
  errors: [ConvexApiError] as const,
}));
