import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { ConvexApiError } from "../errors.ts";

// Input Schema
export interface GetDeploymentInProjectByProjectSlugInput {
  team_id_or_slug: string;
  project_slug: string;
  reference?: string | null;
  defaultProd?: boolean | null;
  defaultDev?: boolean | null;
}
export const GetDeploymentInProjectByProjectSlugInput =
  /*@__PURE__*/ Schema.Struct({
    team_id_or_slug: Schema.String.pipe(T.PathParam()),
    project_slug: Schema.String.pipe(T.PathParam()),
    reference: Schema.optional(Schema.NullOr(Schema.String)),
    defaultProd: Schema.optional(Schema.NullOr(Schema.Boolean)),
    defaultDev: Schema.optional(Schema.NullOr(Schema.Boolean)),
  }).pipe(
    T.Http({
      method: "GET",
      path: "/teams/{team_id_or_slug}/projects/{project_slug}/deployment",
    }),
  ) as unknown as Schema.Codec<GetDeploymentInProjectByProjectSlugInput>;

// Output Schema
export type GetDeploymentInProjectByProjectSlugOutput =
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
export const GetDeploymentInProjectByProjectSlugOutput =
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
  ]) as unknown as Schema.Codec<GetDeploymentInProjectByProjectSlugOutput>;

// The operation
/**
 * Get deployment in project by slug
 *
 * Get a deployment within a project identified by team and project slug,
 * by reference, default production deployment, or default dev deployment
 * for the calling user.
 *
 * @param team_id_or_slug - Team ID or slug
 * @param project_slug - Project slug
 * @param reference - The reference of the deployment to retrieve.
 * @param defaultProd - If true, retrieve the default production deployment.
 * @param defaultDev - If true, retrieve the default dev deployment for the calling user.
 */
export const getDeploymentInProjectByProjectSlug = /*@__PURE__*/ API.make(
  () => ({
    inputSchema: GetDeploymentInProjectByProjectSlugInput,
    outputSchema: GetDeploymentInProjectByProjectSlugOutput,
    errors: [ConvexApiError] as const,
  }),
);
