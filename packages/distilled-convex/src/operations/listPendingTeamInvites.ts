import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { ConvexApiError } from "../errors.ts";

// Input Schema
export interface ListPendingTeamInvitesInput {
  team_id: number;
}
export const ListPendingTeamInvitesInput = /*@__PURE__*/ Schema.Struct({
  team_id: Schema.Number.pipe(T.PathParam()),
}).pipe(
  T.Http({ method: "GET", path: "/teams/{team_id}/list_pending_invites" }),
) as unknown as Schema.Codec<ListPendingTeamInvitesInput>;

// Output Schema
export interface ListPendingTeamInvitesOutput {
  items: ReadonlyArray<{
    email: string;
    expired: boolean;
    role: "admin" | "developer" | "custom";
    customRoles?: ReadonlyArray<{ id: number; name: string }> | null;
  }>;
}
export const ListPendingTeamInvitesOutput = /*@__PURE__*/ Schema.Struct({
  items: Schema.Array(
    Schema.Struct({
      email: Schema.String,
      expired: Schema.Boolean,
      role: Schema.Literals(["admin", "developer", "custom"]),
      customRoles: Schema.optional(
        Schema.NullOr(
          Schema.Array(
            Schema.Struct({
              id: Schema.Number,
              name: Schema.String,
            }),
          ),
        ),
      ),
    }),
  ),
}) as unknown as Schema.Codec<ListPendingTeamInvitesOutput>;

// The operation
/**
 * List pending team invitations
 *
 * List the pending invitations for the given team.
 *
 * @param team_id - Team ID
 */
export const listPendingTeamInvites = /*@__PURE__*/ API.make(() => ({
  inputSchema: ListPendingTeamInvitesInput,
  outputSchema: ListPendingTeamInvitesOutput,
  errors: [ConvexApiError] as const,
}));
