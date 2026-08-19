import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { ConvexApiError } from "../errors.ts";

// Input Schema
export interface CreateProjectInput {
  team_id: number;
  projectName: string;
  deploymentType?: "dev" | "prod" | "preview" | "custom" | null;
  deploymentClass?: string | null;
  deploymentRegion?: "aws-us-east-1" | "aws-eu-west-1" | null;
}
export const CreateProjectInput = /*@__PURE__*/ Schema.Struct({
  team_id: Schema.Number.pipe(T.PathParam()),
  projectName: Schema.String,
  deploymentType: Schema.optional(
    Schema.NullOr(Schema.Literals(["dev", "prod", "preview", "custom"])),
  ),
  deploymentClass: Schema.optional(Schema.NullOr(Schema.String)),
  deploymentRegion: Schema.optional(
    Schema.NullOr(Schema.Literals(["aws-us-east-1", "aws-eu-west-1"])),
  ),
}).pipe(
  T.Http({ method: "POST", path: "/teams/{team_id}/create_project" }),
) as unknown as Schema.Codec<CreateProjectInput>;

// Output Schema
export interface CreateProjectOutput {
  projectId: number;
  id: number;
  slug: string;
  deploymentName?: string | null;
  deploymentUrl?: string | null;
}
export const CreateProjectOutput = /*@__PURE__*/ Schema.Struct({
  projectId: Schema.Number,
  id: Schema.Number,
  slug: Schema.String,
  deploymentName: Schema.optional(Schema.NullOr(Schema.String)),
  deploymentUrl: Schema.optional(Schema.NullOr(Schema.String)),
}) as unknown as Schema.Codec<CreateProjectOutput>;

// The operation
/**
 * Create project
 *
 * Create a new project on a team, optionally provisioning a dev or prod
 * deployment.
 *
 * @param team_id - Team ID
 */
export const createProject = /*@__PURE__*/ API.make(() => ({
  inputSchema: CreateProjectInput,
  outputSchema: CreateProjectOutput,
  errors: [ConvexApiError] as const,
}));
