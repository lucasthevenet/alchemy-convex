import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { ConvexApiError } from "../errors.ts";

// Input Schema
export interface InviteTeamMemberInput {
  team_id: number;
  email: string;
  role: "admin" | "developer" | "custom";
  customRoles?: ReadonlyArray<number> | null;
}
export const InviteTeamMemberInput = /*@__PURE__*/ Schema.Struct({
  team_id: Schema.Number.pipe(T.PathParam()),
  email: Schema.String,
  role: Schema.Literals(["admin", "developer", "custom"]),
  customRoles: Schema.optional(Schema.NullOr(Schema.Array(Schema.Number))),
}).pipe(
  T.Http({ method: "POST", path: "/teams/{team_id}/invite_team_member" }),
) as unknown as Schema.Codec<InviteTeamMemberInput>;

// Output Schema
export type InviteTeamMemberOutput = void;
export const InviteTeamMemberOutput =
  /*@__PURE__*/ Schema.Void as unknown as Schema.Codec<InviteTeamMemberOutput>;

// The operation
/**
 * Invite a team member
 *
 * Invite a member to the given team by email. `role` is required and must be
 * one of `admin`, `developer`, or `custom`. Pass `custom` together with a
 * non-empty `customRoles` list to invite a member into a custom role; for
 * `admin` and `developer`, `customRoles` must be omitted.
 *
 * @param team_id - Team ID
 */
export const inviteTeamMember = /*@__PURE__*/ API.make(() => ({
  inputSchema: InviteTeamMemberInput,
  outputSchema: InviteTeamMemberOutput,
  errors: [ConvexApiError] as const,
}));
