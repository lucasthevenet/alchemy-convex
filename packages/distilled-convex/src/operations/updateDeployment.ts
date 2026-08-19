import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { ConvexApiError } from "../errors.ts";

// Input Schema
export interface UpdateDeploymentInput {
  deployment_name: string;
  reference?: string | null;
  dashboardEditConfirmation?: boolean | null;
  expiresAt?: number | null;
  sendLogsToClient?: boolean | null;
  class?: string | null;
  isDefault?: boolean | null;
  deploymentType?: "dev" | "prod" | "preview" | "custom" | null;
}
export const UpdateDeploymentInput = /*@__PURE__*/ Schema.Struct({
  deployment_name: Schema.String.pipe(T.PathParam()),
  reference: Schema.optional(Schema.NullOr(Schema.String)),
  dashboardEditConfirmation: Schema.optional(Schema.NullOr(Schema.Boolean)),
  expiresAt: Schema.optional(Schema.NullOr(Schema.Number)),
  sendLogsToClient: Schema.optional(Schema.NullOr(Schema.Boolean)),
  class: Schema.optional(Schema.NullOr(Schema.String)),
  isDefault: Schema.optional(Schema.NullOr(Schema.Boolean)),
  deploymentType: Schema.optional(
    Schema.NullOr(Schema.Literals(["dev", "prod", "preview", "custom"])),
  ),
}).pipe(
  T.Http({ method: "PATCH", path: "/deployments/{deployment_name}" }),
) as unknown as Schema.Codec<UpdateDeploymentInput>;

// Output Schema
export type UpdateDeploymentOutput = void;
export const UpdateDeploymentOutput =
  /*@__PURE__*/ Schema.Void as unknown as Schema.Codec<UpdateDeploymentOutput>;

// The operation
/**
 * Update deployment
 *
 * Updates properties of an existing deployment. Only the fields provided in
 * the request body are modified; omitted fields are left unchanged.
 *
 * @param deployment_name - Deployment Name
 */
export const updateDeployment = /*@__PURE__*/ API.make(() => ({
  inputSchema: UpdateDeploymentInput,
  outputSchema: UpdateDeploymentOutput,
  errors: [ConvexApiError] as const,
}));
