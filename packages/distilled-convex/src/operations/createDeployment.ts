import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { ConvexApiError } from "../errors.ts";

// Input Schema
export interface CreateDeploymentInput {
  project_id: number;
  type: "dev" | "prod" | "preview" | "custom";
  class?: string | null;
  region?: "aws-us-east-1" | "aws-eu-west-1" | null;
  reference?: string | null;
  isDefault?: boolean | null;
  expiresAt?: number | null;
}
export const CreateDeploymentInput = /*@__PURE__*/ Schema.Struct({
  project_id: Schema.Number.pipe(T.PathParam()),
  type: Schema.Literals(["dev", "prod", "preview", "custom"]),
  class: Schema.optional(Schema.NullOr(Schema.String)),
  region: Schema.optional(
    Schema.NullOr(Schema.Literals(["aws-us-east-1", "aws-eu-west-1"])),
  ),
  reference: Schema.optional(Schema.NullOr(Schema.String)),
  isDefault: Schema.optional(Schema.NullOr(Schema.Boolean)),
  expiresAt: Schema.optional(Schema.NullOr(Schema.Number)),
}).pipe(
  T.Http({ method: "POST", path: "/projects/{project_id}/create_deployment" }),
) as unknown as Schema.Codec<CreateDeploymentInput>;

// Output Schema
export type CreateDeploymentOutput =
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
export const CreateDeploymentOutput = /*@__PURE__*/ Schema.Union([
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
]) as unknown as Schema.Codec<CreateDeploymentOutput>;

// The operation
/**
 * Create deployment
 *
 * Create a new deployment for a project.
 *
 * @param project_id - Project ID
 */
export const createDeployment = /*@__PURE__*/ API.make(() => ({
  inputSchema: CreateDeploymentInput,
  outputSchema: CreateDeploymentOutput,
  errors: [ConvexApiError] as const,
}));
