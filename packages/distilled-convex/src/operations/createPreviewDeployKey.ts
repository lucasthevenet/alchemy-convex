import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { ConvexApiError } from "../errors.ts";
import { SensitiveOutputString } from "../sensitive.ts";
import * as Redacted from "effect/Redacted";

// Input Schema
export interface CreatePreviewDeployKeyInput {
  project_id: number;
  name: string;
  expiresAt?: number | null;
}
export const CreatePreviewDeployKeyInput = /*@__PURE__*/ Schema.Struct({
  project_id: Schema.Number.pipe(T.PathParam()),
  name: Schema.String,
  expiresAt: Schema.optional(Schema.NullOr(Schema.Number)),
}).pipe(
  T.Http({
    method: "POST",
    path: "/projects/{project_id}/create_preview_deploy_key",
  }),
) as unknown as Schema.Codec<CreatePreviewDeployKeyInput>;

// Output Schema
export interface CreatePreviewDeployKeyOutput {
  previewDeployKey: Redacted.Redacted<string>;
}
export const CreatePreviewDeployKeyOutput = /*@__PURE__*/ Schema.Struct({
  previewDeployKey: SensitiveOutputString,
}) as unknown as Schema.Codec<CreatePreviewDeployKeyOutput>;

// The operation
/**
 * Create preview deploy key
 *
 * Create a preview deploy key like "preview:team-slug:project-slug|ey..."
 * which can be used with the Convex CLI to create and manage preview
 * deployments within the project.
 * When access to the project is granted through an OAuth token this preview
 * deploy key will use the same OAuth-granted token.
 * When access to the project is granted any other way a new token scoped to
 * preview deployments in this project will be created.
 *
 * @param project_id - Project ID
 */
export const createPreviewDeployKey = /*@__PURE__*/ API.make(() => ({
  inputSchema: CreatePreviewDeployKeyInput,
  outputSchema: CreatePreviewDeployKeyOutput,
  errors: [ConvexApiError] as const,
}));
