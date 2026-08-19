import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { ConvexApiError } from "../errors.ts";

// Input Schema
export interface GetTokenDetailsInput {}
export const GetTokenDetailsInput = /*@__PURE__*/ Schema.Struct({}).pipe(
  T.Http({ method: "GET", path: "/token_details" }),
) as unknown as Schema.Codec<GetTokenDetailsInput>;

// Output Schema
export type GetTokenDetailsOutput =
  | {
      id: number;
      teamId: number;
      name: string;
      createTime: number;
      type: "teamToken";
    }
  | {
      id: number;
      projectId: number;
      name: string;
      createTime: number;
      type: "projectToken";
    };
export const GetTokenDetailsOutput = /*@__PURE__*/ Schema.Union([
  Schema.Struct({
    id: Schema.Number,
    teamId: Schema.Number,
    name: Schema.String,
    createTime: Schema.Number,
    type: Schema.Literals(["teamToken"]),
  }),
  Schema.Struct({
    id: Schema.Number,
    projectId: Schema.Number,
    name: Schema.String,
    createTime: Schema.Number,
    type: Schema.Literals(["projectToken"]),
  }),
]) as unknown as Schema.Codec<GetTokenDetailsOutput>;

// The operation
/**
 * Get token details
 *
 * Returns the team ID for team tokens.
 * Especially useful after receiving a team token from an OAuth flow
 * since most endpoints require team ID.
 */
export const getTokenDetails = /*@__PURE__*/ API.make(() => ({
  inputSchema: GetTokenDetailsInput,
  outputSchema: GetTokenDetailsOutput,
  errors: [ConvexApiError] as const,
}));
