import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { ConvexApiError } from "../errors.ts";

// Input Schema
export interface ListDeploymentRegionsInput {
  team_id: number;
}
export const ListDeploymentRegionsInput = /*@__PURE__*/ Schema.Struct({
  team_id: Schema.Number.pipe(T.PathParam()),
}).pipe(
  T.Http({ method: "GET", path: "/teams/{team_id}/list_deployment_regions" }),
) as unknown as Schema.Codec<ListDeploymentRegionsInput>;

// Output Schema
export interface ListDeploymentRegionsOutput {
  items: ReadonlyArray<{
    name: "aws-us-east-1" | "aws-eu-west-1";
    displayName: string;
    available: boolean;
  }>;
}
export const ListDeploymentRegionsOutput = /*@__PURE__*/ Schema.Struct({
  items: Schema.Array(
    Schema.Struct({
      name: Schema.Literals(["aws-us-east-1", "aws-eu-west-1"]),
      displayName: Schema.String,
      available: Schema.Boolean,
    }),
  ),
}) as unknown as Schema.Codec<ListDeploymentRegionsOutput>;

// The operation
/**
 * List deployment regions
 *
 * Lists the available deployment regions for a team.
 *
 * @param team_id - Team ID
 */
export const listDeploymentRegions = /*@__PURE__*/ API.make(() => ({
  inputSchema: ListDeploymentRegionsInput,
  outputSchema: ListDeploymentRegionsOutput,
  errors: [ConvexApiError] as const,
}));
