import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { ConvexApiError } from "../errors.ts";

// Input Schema
export interface DeleteCustomRoleInput {
  team_id: number;
  id: number;
}
export const DeleteCustomRoleInput = /*@__PURE__*/ Schema.Struct({
  team_id: Schema.Number.pipe(T.PathParam()),
  id: Schema.Number,
}).pipe(
  T.Http({ method: "POST", path: "/teams/{team_id}/delete_custom_role" }),
) as unknown as Schema.Codec<DeleteCustomRoleInput>;

// Output Schema
export type DeleteCustomRoleOutput = void;
export const DeleteCustomRoleOutput =
  /*@__PURE__*/ Schema.Void as unknown as Schema.Codec<DeleteCustomRoleOutput>;

// The operation
/**
 * Delete a custom role
 *
 * Deletes a custom role from the team. Fails with `CustomRoleInUse` if
 * the role is still attached to any team members; reassign those members
 * (e.g. via `update_team_member_role`) before retrying.
 *
 * @param team_id - Team ID
 */
export const deleteCustomRole = /*@__PURE__*/ API.make(() => ({
  inputSchema: DeleteCustomRoleInput,
  outputSchema: DeleteCustomRoleOutput,
  errors: [ConvexApiError] as const,
}));
