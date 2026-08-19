import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { ConvexApiError } from "../errors.ts";

// Input Schema
export interface DeleteTeamAccessTokenInput {
  team_id: number;
  id: string;
}
export const DeleteTeamAccessTokenInput = /*@__PURE__*/ Schema.Struct({
  team_id: Schema.Number.pipe(T.PathParam()),
  id: Schema.String,
}).pipe(
  T.Http({ method: "POST", path: "/teams/{team_id}/delete_access_token" }),
) as unknown as Schema.Codec<DeleteTeamAccessTokenInput>;

// Output Schema
export type DeleteTeamAccessTokenOutput = void;
export const DeleteTeamAccessTokenOutput =
  /*@__PURE__*/ Schema.Void as unknown as Schema.Codec<DeleteTeamAccessTokenOutput>;

// The operation
/**
 * Delete a team access token
 *
 * Deletes a team access token, identified by its secret value or name.
 *
 * @param team_id - Team ID
 */
export const deleteTeamAccessToken = /*@__PURE__*/ API.make(() => ({
  inputSchema: DeleteTeamAccessTokenInput,
  outputSchema: DeleteTeamAccessTokenOutput,
  errors: [ConvexApiError] as const,
}));
