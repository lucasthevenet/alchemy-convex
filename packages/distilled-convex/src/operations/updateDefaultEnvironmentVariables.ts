import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { ConvexApiError } from "../errors.ts";

// Input Schema
export interface UpdateDefaultEnvironmentVariablesInput {
  project_id: number;
  changes: ReadonlyArray<{
    name: string;
    deploymentType: "dev" | "prod" | "preview" | "custom";
    value?: string | null;
  }>;
}
export const UpdateDefaultEnvironmentVariablesInput =
  /*@__PURE__*/ Schema.Struct({
    project_id: Schema.Number.pipe(T.PathParam()),
    changes: Schema.Array(
      Schema.Struct({
        name: Schema.String,
        deploymentType: Schema.Literals(["dev", "prod", "preview", "custom"]),
        value: Schema.optional(Schema.NullOr(Schema.String)),
      }),
    ),
  }).pipe(
    T.Http({
      method: "POST",
      path: "/projects/{project_id}/update_default_environment_variables",
    }),
  ) as unknown as Schema.Codec<UpdateDefaultEnvironmentVariablesInput>;

// Output Schema
export type UpdateDefaultEnvironmentVariablesOutput = void;
export const UpdateDefaultEnvironmentVariablesOutput =
  /*@__PURE__*/ Schema.Void as unknown as Schema.Codec<UpdateDefaultEnvironmentVariablesOutput>;

// The operation
/**
 * Update default environment variables
 *
 * Creates, updates, or deletes default environment variables for the specified
 * project. When `value` is a string, the variable is upserted. When `value` is
 * null, the variable is deleted.
 *
 * @param project_id - Project ID
 */
export const updateDefaultEnvironmentVariables = /*@__PURE__*/ API.make(() => ({
  inputSchema: UpdateDefaultEnvironmentVariablesInput,
  outputSchema: UpdateDefaultEnvironmentVariablesOutput,
  errors: [ConvexApiError] as const,
}));
