import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { ConvexApiError } from "../errors.ts";
import { SensitiveOutputString } from "../sensitive.ts";
import * as Redacted from "effect/Redacted";

// Input Schema
export interface CreateTeamAccessTokenInput {
  team_id: number;
}
export const CreateTeamAccessTokenInput = /*@__PURE__*/ Schema.Struct({
  team_id: Schema.Number.pipe(T.PathParam()),
}).pipe(
  T.Http({ method: "POST", path: "/teams/{team_id}/create_access_token" }),
) as unknown as Schema.Codec<CreateTeamAccessTokenInput>;

// Output Schema
export interface CreateTeamAccessTokenOutput {
  accessToken: Redacted.Redacted<string>;
  tokenType: string;
}
export const CreateTeamAccessTokenOutput = /*@__PURE__*/ Schema.Struct({
  accessToken: SensitiveOutputString,
  tokenType: Schema.String,
}) as unknown as Schema.Codec<CreateTeamAccessTokenOutput>;

// The operation
/**
 * Create a team access token
 *
 * @param team_id - Team ID
 */
export const createTeamAccessToken = /*@__PURE__*/ API.make(() => ({
  inputSchema: CreateTeamAccessTokenInput,
  outputSchema: CreateTeamAccessTokenOutput,
  errors: [ConvexApiError] as const,
}));
