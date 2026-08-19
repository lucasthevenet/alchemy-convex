import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { ConvexApiError } from "../errors.ts";

// Input Schema
export interface ListDeploymentsInput {
  project_id: number;
  includeLocal?: boolean;
  isDefault?: boolean | null;
  deploymentType?: "dev" | "prod" | "preview" | "custom" | null;
}
export const ListDeploymentsInput = /*@__PURE__*/ Schema.Struct({
  project_id: Schema.Number.pipe(T.PathParam()),
  includeLocal: Schema.optional(Schema.Boolean),
  isDefault: Schema.optional(Schema.NullOr(Schema.Boolean)),
  deploymentType: Schema.optional(
    Schema.NullOr(Schema.Literals(["dev", "prod", "preview", "custom"])),
  ),
}).pipe(
  T.Http({ method: "GET", path: "/projects/{project_id}/list_deployments" }),
) as unknown as Schema.Codec<ListDeploymentsInput>;

// Output Schema
export type ListDeploymentsOutput = ReadonlyArray<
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
    }
>;
export const ListDeploymentsOutput = /*@__PURE__*/ Schema.Array(
  Schema.Union([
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
  ]),
) as unknown as Schema.Codec<ListDeploymentsOutput>;

// The operation
/**
 * List deployments
 *
 * List deployments for a projects.
 *
 * @param project_id - Project ID
 * @param includeLocal - If true, include local deployments in the response (filtered to only
show local deployments created by the requesting team member).
 * @param isDefault - If true, only include default deployments. If false, only include
non-default deployments.
 * @param deploymentType - Only include deployments of the given deployment type.
 */
export const listDeployments = /*@__PURE__*/ API.make(() => ({
  inputSchema: ListDeploymentsInput,
  outputSchema: ListDeploymentsOutput,
  errors: [ConvexApiError] as const,
}));
