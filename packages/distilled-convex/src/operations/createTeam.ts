import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { ConvexApiError } from "../errors.ts";

// Input Schema
export interface CreateTeamInput {
  defaultRegion: "aws-us-east-1" | "aws-eu-west-1";
  name: string;
}
export const CreateTeamInput = /*@__PURE__*/ Schema.Struct({
  defaultRegion: Schema.Literals(["aws-us-east-1", "aws-eu-west-1"]),
  name: Schema.String,
}).pipe(
  T.Http({ method: "POST", path: "/teams/create_team" }),
) as unknown as Schema.Codec<CreateTeamInput>;

// Output Schema
export interface CreateTeamOutput {
  id: number;
  name: string;
  slug: string;
  creator?: number | null;
  suspended: boolean;
  referralCode: string;
  referredBy?: number | null;
  managedBy?: "vercel" | { oauthApp: string } | null;
  defaultRegion?: "aws-us-east-1" | "aws-eu-west-1" | null;
  ssoLoginId?: string | null;
  managedByUrl?: string | null;
}
export const CreateTeamOutput = /*@__PURE__*/ Schema.Struct({
  id: Schema.Number,
  name: Schema.String,
  slug: Schema.String,
  creator: Schema.optional(Schema.NullOr(Schema.Number)),
  suspended: Schema.Boolean,
  referralCode: Schema.String,
  referredBy: Schema.optional(Schema.NullOr(Schema.Number)),
  managedBy: Schema.optional(
    Schema.NullOr(
      Schema.Union([
        Schema.Literals(["vercel"]),
        Schema.Struct({
          oauthApp: Schema.String,
        }),
      ]),
    ),
  ),
  defaultRegion: Schema.optional(
    Schema.NullOr(Schema.Literals(["aws-us-east-1", "aws-eu-west-1"])),
  ),
  ssoLoginId: Schema.optional(Schema.NullOr(Schema.String)),
  managedByUrl: Schema.optional(Schema.NullOr(Schema.String)),
}) as unknown as Schema.Codec<CreateTeamOutput>;

// The operation
/**
 * Create a team
 */
export const createTeam = /*@__PURE__*/ API.make(() => ({
  inputSchema: CreateTeamInput,
  outputSchema: CreateTeamOutput,
  errors: [ConvexApiError] as const,
}));
