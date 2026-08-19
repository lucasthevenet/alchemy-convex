import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { ConvexApiError } from "../errors.ts";

// Input Schema
export interface ListAuditLogEventsInput {
  team_id: number;
  from: number;
  to: number;
  memberId?: number | null;
  action?:
    | "team:join"
    | "team:create"
    | "team:update"
    | "team:delete"
    | "project:create"
    | "project:transfer"
    | "project:receive"
    | "project:update"
    | "project:delete"
    | "defaultEnvironmentVariable:create"
    | "defaultEnvironmentVariable:update"
    | "defaultEnvironmentVariable:delete"
    | "deployment:create"
    | "deployment:delete"
    | "member:invite"
    | "member:cancelInvitation"
    | "member:remove"
    | "member:updateRole"
    | "project:updateMemberRole"
    | "billing:paymentMethod:update"
    | "billing:contact:update"
    | "billing:address:update"
    | "billing:subscription:create"
    | "billing:subscription:resume"
    | "billing:subscription:cancel"
    | "billing:subscription:changePlan"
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
    | "deployment:customDomain:create"
    | "deployment:customDomain:delete"
    | "deployment:backups:create"
    | "deployment:backups:import"
    | "deployment:backups:configurePeriodic"
    | "deployment:backups:disablePeriodic"
    | "deployment:backups:delete"
    | "team:disableExceedingSpendingLimits"
    | "billing:spendingLimit:update"
    | "team:applyReferralCode"
    | "oauthApplication:create"
    | "oauthApplication:update"
    | "oauthApplication:delete"
    | "oauthApplication:verify"
    | "oauthApplication:generateClientSecret"
    | "integration:workos:team:create"
    | "integration:workos:environment:create"
    | "integration:workos:environment:delete"
    | "integration:workos:environment:retrieveCredentials"
    | "integration:workos:team:disconnect"
    | "integration:workos:team:inviteMember"
    | "integration:workos:projectEnvironment:create"
    | "integration:workos:projectEnvironment:delete"
    | "integration:workos:projectEnvironment:retrieveCredentials"
    | "sso:enable"
    | "sso:disable"
    | "sso:update"
    | "deployment:transfer"
    | "deployment:receive"
    | "deployment:update"
    | "customRole:create"
    | "customRole:update"
    | "customRole:delete";
  limit?: number | null;
  cursor?: string | null;
}
export const ListAuditLogEventsInput = /*@__PURE__*/ Schema.Struct({
  team_id: Schema.Number.pipe(T.PathParam()),
  from: Schema.Number,
  to: Schema.Number,
  memberId: Schema.optional(Schema.NullOr(Schema.Number)),
  action: Schema.optional(
    Schema.Literals([
      "team:join",
      "team:create",
      "team:update",
      "team:delete",
      "project:create",
      "project:transfer",
      "project:receive",
      "project:update",
      "project:delete",
      "defaultEnvironmentVariable:create",
      "defaultEnvironmentVariable:update",
      "defaultEnvironmentVariable:delete",
      "deployment:create",
      "deployment:delete",
      "member:invite",
      "member:cancelInvitation",
      "member:remove",
      "member:updateRole",
      "project:updateMemberRole",
      "billing:paymentMethod:update",
      "billing:contact:update",
      "billing:address:update",
      "billing:subscription:create",
      "billing:subscription:resume",
      "billing:subscription:cancel",
      "billing:subscription:changePlan",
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
      "deployment:customDomain:create",
      "deployment:customDomain:delete",
      "deployment:backups:create",
      "deployment:backups:import",
      "deployment:backups:configurePeriodic",
      "deployment:backups:disablePeriodic",
      "deployment:backups:delete",
      "team:disableExceedingSpendingLimits",
      "billing:spendingLimit:update",
      "team:applyReferralCode",
      "oauthApplication:create",
      "oauthApplication:update",
      "oauthApplication:delete",
      "oauthApplication:verify",
      "oauthApplication:generateClientSecret",
      "integration:workos:team:create",
      "integration:workos:environment:create",
      "integration:workos:environment:delete",
      "integration:workos:environment:retrieveCredentials",
      "integration:workos:team:disconnect",
      "integration:workos:team:inviteMember",
      "integration:workos:projectEnvironment:create",
      "integration:workos:projectEnvironment:delete",
      "integration:workos:projectEnvironment:retrieveCredentials",
      "sso:enable",
      "sso:disable",
      "sso:update",
      "deployment:transfer",
      "deployment:receive",
      "deployment:update",
      "customRole:create",
      "customRole:update",
      "customRole:delete",
    ]),
  ),
  limit: Schema.optional(Schema.NullOr(Schema.Number)),
  cursor: Schema.optional(Schema.NullOr(Schema.String)),
}).pipe(
  T.Http({ method: "GET", path: "/teams/{team_id}/list_audit_log_events" }),
) as unknown as Schema.Codec<ListAuditLogEventsInput>;

// Output Schema
export interface ListAuditLogEventsOutput {
  items: ReadonlyArray<{
    teamId: number;
    actor:
      | { kind: "system" }
      | { member_id: number; kind: "member" }
      | {
          member_id?: number | null;
          token_id: number;
          client_id?: string | null;
          kind: "token";
        }
      | { client_id: string; kind: "integration" };
    action:
      | "team:join"
      | "team:create"
      | "team:update"
      | "team:delete"
      | "project:create"
      | "project:transfer"
      | "project:receive"
      | "project:update"
      | "project:delete"
      | "defaultEnvironmentVariable:create"
      | "defaultEnvironmentVariable:update"
      | "defaultEnvironmentVariable:delete"
      | "deployment:create"
      | "deployment:delete"
      | "member:invite"
      | "member:cancelInvitation"
      | "member:remove"
      | "member:updateRole"
      | "project:updateMemberRole"
      | "billing:paymentMethod:update"
      | "billing:contact:update"
      | "billing:address:update"
      | "billing:subscription:create"
      | "billing:subscription:resume"
      | "billing:subscription:cancel"
      | "billing:subscription:changePlan"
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
      | "deployment:customDomain:create"
      | "deployment:customDomain:delete"
      | "deployment:backups:create"
      | "deployment:backups:import"
      | "deployment:backups:configurePeriodic"
      | "deployment:backups:disablePeriodic"
      | "deployment:backups:delete"
      | "team:disableExceedingSpendingLimits"
      | "billing:spendingLimit:update"
      | "team:applyReferralCode"
      | "oauthApplication:create"
      | "oauthApplication:update"
      | "oauthApplication:delete"
      | "oauthApplication:verify"
      | "oauthApplication:generateClientSecret"
      | "integration:workos:team:create"
      | "integration:workos:environment:create"
      | "integration:workos:environment:delete"
      | "integration:workos:environment:retrieveCredentials"
      | "integration:workos:team:disconnect"
      | "integration:workos:team:inviteMember"
      | "integration:workos:projectEnvironment:create"
      | "integration:workos:projectEnvironment:delete"
      | "integration:workos:projectEnvironment:retrieveCredentials"
      | "sso:enable"
      | "sso:disable"
      | "sso:update"
      | "deployment:transfer"
      | "deployment:receive"
      | "deployment:update"
      | "customRole:create"
      | "customRole:update"
      | "customRole:delete";
    createTime: number;
    metadata: unknown;
    clientIp?: string | null;
    clientUserAgent?: string | null;
  }>;
  pagination: { hasMore: boolean; nextCursor?: string | null };
}
export const ListAuditLogEventsOutput = /*@__PURE__*/ Schema.Struct({
  items: Schema.Array(
    Schema.Struct({
      teamId: Schema.Number,
      actor: Schema.Union([
        Schema.Struct({
          kind: Schema.Literals(["system"]),
        }),
        Schema.Struct({
          member_id: Schema.Number,
          kind: Schema.Literals(["member"]),
        }),
        Schema.Struct({
          member_id: Schema.optional(Schema.NullOr(Schema.Number)),
          token_id: Schema.Number,
          client_id: Schema.optional(Schema.NullOr(Schema.String)),
          kind: Schema.Literals(["token"]),
        }),
        Schema.Struct({
          client_id: Schema.String,
          kind: Schema.Literals(["integration"]),
        }),
      ]),
      action: Schema.Literals([
        "team:join",
        "team:create",
        "team:update",
        "team:delete",
        "project:create",
        "project:transfer",
        "project:receive",
        "project:update",
        "project:delete",
        "defaultEnvironmentVariable:create",
        "defaultEnvironmentVariable:update",
        "defaultEnvironmentVariable:delete",
        "deployment:create",
        "deployment:delete",
        "member:invite",
        "member:cancelInvitation",
        "member:remove",
        "member:updateRole",
        "project:updateMemberRole",
        "billing:paymentMethod:update",
        "billing:contact:update",
        "billing:address:update",
        "billing:subscription:create",
        "billing:subscription:resume",
        "billing:subscription:cancel",
        "billing:subscription:changePlan",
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
        "deployment:customDomain:create",
        "deployment:customDomain:delete",
        "deployment:backups:create",
        "deployment:backups:import",
        "deployment:backups:configurePeriodic",
        "deployment:backups:disablePeriodic",
        "deployment:backups:delete",
        "team:disableExceedingSpendingLimits",
        "billing:spendingLimit:update",
        "team:applyReferralCode",
        "oauthApplication:create",
        "oauthApplication:update",
        "oauthApplication:delete",
        "oauthApplication:verify",
        "oauthApplication:generateClientSecret",
        "integration:workos:team:create",
        "integration:workos:environment:create",
        "integration:workos:environment:delete",
        "integration:workos:environment:retrieveCredentials",
        "integration:workos:team:disconnect",
        "integration:workos:team:inviteMember",
        "integration:workos:projectEnvironment:create",
        "integration:workos:projectEnvironment:delete",
        "integration:workos:projectEnvironment:retrieveCredentials",
        "sso:enable",
        "sso:disable",
        "sso:update",
        "deployment:transfer",
        "deployment:receive",
        "deployment:update",
        "customRole:create",
        "customRole:update",
        "customRole:delete",
      ]),
      createTime: Schema.Number,
      metadata: Schema.Unknown,
      clientIp: Schema.optional(Schema.NullOr(Schema.String)),
      clientUserAgent: Schema.optional(Schema.NullOr(Schema.String)),
    }),
  ),
  pagination: Schema.Struct({
    hasMore: Schema.Boolean,
    nextCursor: Schema.optional(Schema.NullOr(Schema.String)),
  }),
}) as unknown as Schema.Codec<ListAuditLogEventsOutput>;

// The operation
/**
 * List audit log events
 *
 * List a team's audit log events within a time range, with optional filters.
 *
 * @param team_id - Team ID
 * @param from - Start of the time range, in milliseconds since epoch.
 * @param to - End of the time range, in milliseconds since epoch.
 * @param memberId - Only return events performed by this member.
 * @param limit - Maximum number of events to return (1-100, defaults to 15).
 * @param cursor - Cursor from a previous response to fetch the next page.
 */
export const listAuditLogEvents = /*@__PURE__*/ API.makePaginated(() => ({
  inputSchema: ListAuditLogEventsInput,
  outputSchema: ListAuditLogEventsOutput,
  errors: [ConvexApiError] as const,
  pagination: {
    mode: "cursor",
    inputToken: "cursor",
    outputToken: "pagination.nextCursor",
    items: "items",
  },
}));
