import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { ConvexApiError } from "../errors.ts";

// Input Schema
export interface ListCustomRolesInput {
  team_id: number;
  cursor?: string;
  limit?: number;
}
export const ListCustomRolesInput = /*@__PURE__*/ Schema.Struct({
  team_id: Schema.Number.pipe(T.PathParam()),
  cursor: Schema.optional(Schema.String),
  limit: Schema.optional(Schema.Number),
}).pipe(
  T.Http({ method: "GET", path: "/teams/{team_id}/list_custom_roles" }),
) as unknown as Schema.Codec<ListCustomRolesInput>;

// Output Schema
export interface ListCustomRolesOutput {
  items: ReadonlyArray<{
    id: number;
    teamId: number;
    name: string;
    description?: string | null;
    statements: ReadonlyArray<{
      effect: "allow" | "deny";
      actions:
        | "*"
        | ReadonlyArray<
            | "team:update"
            | "team:delete"
            | "project:create"
            | "project:transfer"
            | "project:receive"
            | "project:update"
            | "project:delete"
            | "project:view"
            | "project:updateMemberRole"
            | "defaultEnvironmentVariable:create"
            | "defaultEnvironmentVariable:update"
            | "defaultEnvironmentVariable:delete"
            | "defaultEnvironmentVariable:view"
            | "deployment:create"
            | "deployment:transfer"
            | "deployment:receive"
            | "deployment:updateReference"
            | "deployment:updateDashboardEditConfirmation"
            | "deployment:updateExpiresAt"
            | "deployment:updateSendLogsToClient"
            | "deployment:updateClass"
            | "deployment:updateIsDefault"
            | "deployment:updateType"
            | "deployment:delete"
            | "deployment:view"
            | "deployment:integrations:view"
            | "deployment:integrations:write"
            | "deployment:customDomain:create"
            | "deployment:customDomain:delete"
            | "deployment:customDomain:view"
            | "member:invite"
            | "member:cancelInvitation"
            | "member:remove"
            | "member:updateRole"
            | "member:view"
            | "billing:paymentMethod:update"
            | "billing:contact:update"
            | "billing:address:update"
            | "billing:subscription:changePlan"
            | "billing:spendingLimit:update"
            | "billing:view"
            | "billing:invoices:view"
            | "team:auditLog:view"
            | "team:token:create"
            | "team:token:update"
            | "team:token:delete"
            | "team:token:view"
            | "project:token:create"
            | "project:token:update"
            | "project:token:delete"
            | "project:token:view"
            | "deployment:token:create"
            | "deployment:token:update"
            | "deployment:token:delete"
            | "deployment:token:view"
            | "oauthApplication:create"
            | "oauthApplication:update"
            | "oauthApplication:delete"
            | "oauthApplication:view"
            | "oauthApplication:generateClientSecret"
            | "team:usage:view"
            | "deployment:insights:view"
            | "deployment:backups:create"
            | "deployment:backups:import"
            | "deployment:backups:configurePeriodic"
            | "deployment:backups:disablePeriodic"
            | "deployment:backups:delete"
            | "deployment:backups:view"
            | "sso:enable"
            | "sso:disable"
            | "sso:update"
            | "sso:view"
            | "customRole:view"
            | "integration:view"
            | "integration:create"
            | "integration:update"
            | "integration:delete"
            | "deployment:deploy"
            | "deployment:env:view"
            | "deployment:env:write"
            | "deployment:pause"
            | "deployment:unpause"
            | "deployment:logs:view"
            | "deployment:metrics:view"
            | "deployment:data:view"
            | "deployment:data:write"
            | "deployment:backups:download"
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
      resource: string;
    }>;
    creator?: number | null;
    createTime: number;
  }>;
  pagination: { hasMore: boolean; nextCursor?: string | null };
}
export const ListCustomRolesOutput = /*@__PURE__*/ Schema.Struct({
  items: Schema.Array(
    Schema.Struct({
      id: Schema.Number,
      teamId: Schema.Number,
      name: Schema.String,
      description: Schema.optional(Schema.NullOr(Schema.String)),
      statements: Schema.Array(
        Schema.Struct({
          effect: Schema.Literals(["allow", "deny"]),
          actions: Schema.Union([
            Schema.Literals(["*"]),
            Schema.Array(
              Schema.Literals([
                "team:update",
                "team:delete",
                "project:create",
                "project:transfer",
                "project:receive",
                "project:update",
                "project:delete",
                "project:view",
                "project:updateMemberRole",
                "defaultEnvironmentVariable:create",
                "defaultEnvironmentVariable:update",
                "defaultEnvironmentVariable:delete",
                "defaultEnvironmentVariable:view",
                "deployment:create",
                "deployment:transfer",
                "deployment:receive",
                "deployment:updateReference",
                "deployment:updateDashboardEditConfirmation",
                "deployment:updateExpiresAt",
                "deployment:updateSendLogsToClient",
                "deployment:updateClass",
                "deployment:updateIsDefault",
                "deployment:updateType",
                "deployment:delete",
                "deployment:view",
                "deployment:integrations:view",
                "deployment:integrations:write",
                "deployment:customDomain:create",
                "deployment:customDomain:delete",
                "deployment:customDomain:view",
                "member:invite",
                "member:cancelInvitation",
                "member:remove",
                "member:updateRole",
                "member:view",
                "billing:paymentMethod:update",
                "billing:contact:update",
                "billing:address:update",
                "billing:subscription:changePlan",
                "billing:spendingLimit:update",
                "billing:view",
                "billing:invoices:view",
                "team:auditLog:view",
                "team:token:create",
                "team:token:update",
                "team:token:delete",
                "team:token:view",
                "project:token:create",
                "project:token:update",
                "project:token:delete",
                "project:token:view",
                "deployment:token:create",
                "deployment:token:update",
                "deployment:token:delete",
                "deployment:token:view",
                "oauthApplication:create",
                "oauthApplication:update",
                "oauthApplication:delete",
                "oauthApplication:view",
                "oauthApplication:generateClientSecret",
                "team:usage:view",
                "deployment:insights:view",
                "deployment:backups:create",
                "deployment:backups:import",
                "deployment:backups:configurePeriodic",
                "deployment:backups:disablePeriodic",
                "deployment:backups:delete",
                "deployment:backups:view",
                "sso:enable",
                "sso:disable",
                "sso:update",
                "sso:view",
                "customRole:view",
                "integration:view",
                "integration:create",
                "integration:update",
                "integration:delete",
                "deployment:deploy",
                "deployment:env:view",
                "deployment:env:write",
                "deployment:pause",
                "deployment:unpause",
                "deployment:logs:view",
                "deployment:metrics:view",
                "deployment:data:view",
                "deployment:data:write",
                "deployment:backups:download",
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
          ]),
          resource: Schema.String,
        }),
      ),
      creator: Schema.optional(Schema.NullOr(Schema.Number)),
      createTime: Schema.Number,
    }),
  ),
  pagination: Schema.Struct({
    hasMore: Schema.Boolean,
    nextCursor: Schema.optional(Schema.NullOr(Schema.String)),
  }),
}) as unknown as Schema.Codec<ListCustomRolesOutput>;

// The operation
/**
 * List custom roles
 *
 * Lists all custom roles for the team with cursor-based pagination.
 *
 * @param team_id - Team ID
 * @param cursor - Cursor for pagination
 * @param limit - Max results per page (default: 100, max: 100)
 */
export const listCustomRoles = /*@__PURE__*/ API.makePaginated(() => ({
  inputSchema: ListCustomRolesInput,
  outputSchema: ListCustomRolesOutput,
  errors: [ConvexApiError] as const,
  pagination: {
    mode: "cursor",
    inputToken: "cursor",
    outputToken: "pagination.nextCursor",
    items: "items",
  },
}));
