import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { ConvexApiError } from "../errors.ts";

// Input Schema
export interface ListDeploymentClassesInput {
  team_id: number;
}
export const ListDeploymentClassesInput = /*@__PURE__*/ Schema.Struct({
  team_id: Schema.Number.pipe(T.PathParam()),
}).pipe(
  T.Http({ method: "GET", path: "/teams/{team_id}/list_deployment_classes" }),
) as unknown as Schema.Codec<ListDeploymentClassesInput>;

// Output Schema
export interface ListDeploymentClassesOutput {
  items: ReadonlyArray<{
    type: "s16" | "s256" | "d1024" | "d2048";
    available: boolean;
  }>;
}
export const ListDeploymentClassesOutput = /*@__PURE__*/ Schema.Struct({
  items: Schema.Array(
    Schema.Struct({
      type: Schema.Literals(["s16", "s256", "d1024", "d2048"]),
      available: Schema.Boolean,
    }),
  ),
}) as unknown as Schema.Codec<ListDeploymentClassesOutput>;

// The operation
/**
 * List deployment classes
 *
 * Lists the available deployment classes for a team.
 *
 * @param team_id - Team ID
 */
export const listDeploymentClasses = /*@__PURE__*/ API.make(() => ({
  inputSchema: ListDeploymentClassesInput,
  outputSchema: ListDeploymentClassesOutput,
  errors: [ConvexApiError] as const,
}));
