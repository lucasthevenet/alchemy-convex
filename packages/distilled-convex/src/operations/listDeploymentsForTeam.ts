import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { ConvexApiError } from "../errors.ts";

// Input Schema
export interface ListDeploymentsForTeamInput {
  team_id: number;
  cursor?: string;
  limit?: number;
  sortBy?: string;
  sortOrder?: string;
  deploymentType?: string;
  q?: string;
  projectId?: number;
  creator?: number;
  isDefault?: boolean;
}
export const ListDeploymentsForTeamInput = /*@__PURE__*/ Schema.Struct({
  team_id: Schema.Number.pipe(T.PathParam()),
  cursor: Schema.optional(Schema.String),
  limit: Schema.optional(Schema.Number),
  sortBy: Schema.optional(Schema.String),
  sortOrder: Schema.optional(Schema.String),
  deploymentType: Schema.optional(Schema.String),
  q: Schema.optional(Schema.String),
  projectId: Schema.optional(Schema.Number),
  creator: Schema.optional(Schema.Number),
  isDefault: Schema.optional(Schema.Boolean),
}).pipe(
  T.Http({ method: "GET", path: "/teams/{team_id}/list_deployments" }),
) as unknown as Schema.Codec<ListDeploymentsForTeamInput>;

// Output Schema
export interface ListDeploymentsForTeamOutput {
  items: ReadonlyArray<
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
  pagination: { hasMore: boolean; nextCursor?: string | null };
}
export const ListDeploymentsForTeamOutput = /*@__PURE__*/ Schema.Struct({
  items: Schema.Array(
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
        dashboardEditConfirmation: Schema.optional(
          Schema.NullOr(Schema.Boolean),
        ),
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
  ),
  pagination: Schema.Struct({
    hasMore: Schema.Boolean,
    nextCursor: Schema.optional(Schema.NullOr(Schema.String)),
  }),
}) as unknown as Schema.Codec<ListDeploymentsForTeamOutput>;

// The operation
/**
 * List deployments for team
 *
 * Lists deployments for a team with pagination, sorting, and filtering.
 *
 * @param team_id - Team ID
 * @param cursor - Cursor for pagination
 * @param limit - Max results per page (default: 100, max: 100)
 * @param sortBy - Sort field: createTime, lastDeployTime, reference
 * @param sortOrder - Sort order: asc, desc
 * @param deploymentType - Filter by type: dev, prod, preview, custom
 * @param q - Search by deployment name or reference
 * @param projectId - Filter by project ID
 * @param creator - Filter by creator member ID
 * @param isDefault - Filter by default deployment status
 */
export const listDeploymentsForTeam = /*@__PURE__*/ API.makePaginated(() => ({
  inputSchema: ListDeploymentsForTeamInput,
  outputSchema: ListDeploymentsForTeamOutput,
  errors: [ConvexApiError] as const,
  pagination: {
    mode: "cursor",
    inputToken: "cursor",
    outputToken: "pagination.nextCursor",
    items: "items",
  },
}));
