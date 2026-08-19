import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { ConvexApiError } from "../errors.ts";

// Input Schema
export interface UpdateTeamMemberRoleInput {
  team_id: number;
  memberId: number;
  role?: "admin" | "developer" | "custom" | null;
  customRoles?: ReadonlyArray<number> | null;
}
export const UpdateTeamMemberRoleInput = /*@__PURE__*/ Schema.Struct({
  team_id: Schema.Number.pipe(T.PathParam()),
  memberId: Schema.Number,
  role: Schema.optional(
    Schema.NullOr(Schema.Literals(["admin", "developer", "custom"])),
  ),
  customRoles: Schema.optional(Schema.NullOr(Schema.Array(Schema.Number))),
}).pipe(
  T.Http({ method: "POST", path: "/teams/{team_id}/update_team_member_role" }),
) as unknown as Schema.Codec<UpdateTeamMemberRoleInput>;

// Output Schema
export type UpdateTeamMemberRoleOutput = void;
export const UpdateTeamMemberRoleOutput =
  /*@__PURE__*/ Schema.Void as unknown as Schema.Codec<UpdateTeamMemberRoleOutput>;

// The operation
/**
 * Update a team member's role
 *
 * Sets either the member's built-in `role` (admin/developer) or their
 * `customRoles`. The two fields are mutually exclusive: setting `role`
 * clears `customRoles`, and setting `customRoles` (must be non-empty)
 * puts the member in the `custom` role.
 *
 * @param team_id - Team ID
 */
export const updateTeamMemberRole = /*@__PURE__*/ API.make(() => ({
  inputSchema: UpdateTeamMemberRoleInput,
  outputSchema: UpdateTeamMemberRoleOutput,
  errors: [ConvexApiError] as const,
}));
