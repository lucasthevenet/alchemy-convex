import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { ConvexApiError } from "../errors.ts";

// Input Schema
export interface CancelTeamMemberInviteInput {
  team_id: number;
  email: string;
}
export const CancelTeamMemberInviteInput = /*@__PURE__*/ Schema.Struct({
  team_id: Schema.Number.pipe(T.PathParam()),
  email: Schema.String,
}).pipe(
  T.Http({
    method: "POST",
    path: "/teams/{team_id}/cancel_team_member_invite",
  }),
) as unknown as Schema.Codec<CancelTeamMemberInviteInput>;

// Output Schema
export type CancelTeamMemberInviteOutput = void;
export const CancelTeamMemberInviteOutput =
  /*@__PURE__*/ Schema.Void as unknown as Schema.Codec<CancelTeamMemberInviteOutput>;

// The operation
/**
 * Cancel a pending team invitation
 *
 * @param team_id - Team ID
 */
export const cancelTeamMemberInvite = /*@__PURE__*/ API.make(() => ({
  inputSchema: CancelTeamMemberInviteInput,
  outputSchema: CancelTeamMemberInviteOutput,
  errors: [ConvexApiError] as const,
}));
