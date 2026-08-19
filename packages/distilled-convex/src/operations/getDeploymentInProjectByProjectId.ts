import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { ConvexApiError } from "../errors.ts";

// Input Schema
export interface GetDeploymentInProjectByProjectIdInput {
  project_id: number;
  reference?: string | null;
  defaultProd?: boolean | null;
  defaultDev?: boolean | null;
}
export const GetDeploymentInProjectByProjectIdInput =
  /*@__PURE__*/ Schema.Struct({
    project_id: Schema.Number.pipe(T.PathParam()),
    reference: Schema.optional(Schema.NullOr(Schema.String)),
    defaultProd: Schema.optional(Schema.NullOr(Schema.Boolean)),
    defaultDev: Schema.optional(Schema.NullOr(Schema.Boolean)),
  }).pipe(
    T.Http({ method: "GET", path: "/projects/{project_id}/deployment" }),
  ) as unknown as Schema.Codec<GetDeploymentInProjectByProjectIdInput>;

// Output Schema
export type GetDeploymentInProjectByProjectIdOutput =
  | {
      id: number;
      name: string;
      createTime: number;
      lastDeployTime?: number | null;
      deploymentType: "dev" | "prod" | "preview" | "custom";
      projectId: number;
      creator?: number | null;
      previewIdentifier?: string | null;
      region: "aws-us-east-1" | "aws-eu-west-1";
      isDefault: boolean;
      reference: string;
      dashboardEditConfirmation?: boolean | null;
      deploymentUrl: string;
      expiresAt?: number | null;
      class: string;
      sendLogsToClient?: boolean | null;
      kind: "cloud";
    }
  | {
      name: string;
      createTime: number;
      deploymentType: "dev" | "prod" | "preview" | "custom";
      projectId: number;
      creator: number;
      previewIdentifier?: string | null;
      port: number;
      deviceName: string;
      isActive: boolean;
      kind: "local";
    };
export const GetDeploymentInProjectByProjectIdOutput =
  /*@__PURE__*/ Schema.Union([
    Schema.Struct({
      id: Schema.Number,
      name: Schema.String,
      createTime: Schema.Number,
      lastDeployTime: Schema.optional(Schema.NullOr(Schema.Number)),
      deploymentType: Schema.Literals(["dev", "prod", "preview", "custom"]),
      projectId: Schema.Number,
      creator: Schema.optional(Schema.NullOr(Schema.Number)),
      previewIdentifier: Schema.optional(Schema.NullOr(Schema.String)),
      region: Schema.Literals(["aws-us-east-1", "aws-eu-west-1"]),
      isDefault: Schema.Boolean,
      reference: Schema.String,
      dashboardEditConfirmation: Schema.optional(Schema.NullOr(Schema.Boolean)),
      deploymentUrl: Schema.String,
      expiresAt: Schema.optional(Schema.NullOr(Schema.Number)),
      class: Schema.String,
      sendLogsToClient: Schema.optional(Schema.NullOr(Schema.Boolean)),
      kind: Schema.Literals(["cloud"]),
    }),
    Schema.Struct({
      name: Schema.String,
      createTime: Schema.Number,
      deploymentType: Schema.Literals(["dev", "prod", "preview", "custom"]),
      projectId: Schema.Number,
      creator: Schema.Number,
      previewIdentifier: Schema.optional(Schema.NullOr(Schema.String)),
      port: Schema.Number,
      deviceName: Schema.String,
      isActive: Schema.Boolean,
      kind: Schema.Literals(["local"]),
    }),
  ]) as unknown as Schema.Codec<GetDeploymentInProjectByProjectIdOutput>;

// The operation
/**
 * Get deployment in project by id
 *
 * Get a deployment within a project by reference, default production
 * deployment, or default dev deployment for the calling user.
 *
 * @param project_id - Project ID
 * @param reference - The reference of the deployment to retrieve.
 * @param defaultProd - If true, retrieve the default production deployment.
 * @param defaultDev - If true, retrieve the default dev deployment for the calling user.
 */
export const getDeploymentInProjectByProjectId = /*@__PURE__*/ API.make(() => ({
  inputSchema: GetDeploymentInProjectByProjectIdInput,
  outputSchema: GetDeploymentInProjectByProjectIdOutput,
  errors: [ConvexApiError] as const,
}));
