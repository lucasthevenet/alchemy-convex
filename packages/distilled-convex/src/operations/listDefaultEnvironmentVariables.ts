import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { ConvexApiError } from "../errors.ts";

// Input Schema
export interface ListDefaultEnvironmentVariablesInput {
  project_id: number;
  name?: string | null;
  deploymentType?: "dev" | "prod" | "preview" | "custom" | null;
}
export const ListDefaultEnvironmentVariablesInput = /*@__PURE__*/ Schema.Struct(
  {
    project_id: Schema.Number.pipe(T.PathParam()),
    name: Schema.optional(Schema.NullOr(Schema.String)),
    deploymentType: Schema.optional(
      Schema.NullOr(Schema.Literals(["dev", "prod", "preview", "custom"])),
    ),
  },
).pipe(
  T.Http({
    method: "GET",
    path: "/projects/{project_id}/list_default_environment_variables",
  }),
) as unknown as Schema.Codec<ListDefaultEnvironmentVariablesInput>;

// Output Schema
export interface ListDefaultEnvironmentVariablesOutput {
  items: ReadonlyArray<{
    name: string;
    value: string;
    deploymentTypes: ReadonlyArray<"dev" | "prod" | "preview" | "custom">;
  }>;
  pagination: { hasMore: boolean; nextCursor?: string | null };
}
export const ListDefaultEnvironmentVariablesOutput =
  /*@__PURE__*/ Schema.Struct({
    items: Schema.Array(
      Schema.Struct({
        name: Schema.String,
        value: Schema.String,
        deploymentTypes: Schema.Array(
          Schema.Literals(["dev", "prod", "preview", "custom"]),
        ),
      }),
    ),
    pagination: Schema.Struct({
      hasMore: Schema.Boolean,
      nextCursor: Schema.optional(Schema.NullOr(Schema.String)),
    }),
  }) as unknown as Schema.Codec<ListDefaultEnvironmentVariablesOutput>;

// The operation
/**
 * List default environment variables
 *
 * Lists all default environment variables for the specified project, with
 * optional filtering by name and deployment type.
 *
 * @param project_id - Project ID
 * @param name - Filter by exact environment variable name.
 * @param deploymentType - Filter by deployment type
 */
export const listDefaultEnvironmentVariables = /*@__PURE__*/ API.make(() => ({
  inputSchema: ListDefaultEnvironmentVariablesInput,
  outputSchema: ListDefaultEnvironmentVariablesOutput,
  errors: [ConvexApiError] as const,
}));
