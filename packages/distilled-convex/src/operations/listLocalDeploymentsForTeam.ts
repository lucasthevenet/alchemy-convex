import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { ConvexApiError } from "../errors.ts";

// Input Schema
export interface ListLocalDeploymentsForTeamInput {
  team_id: number;
}
export const ListLocalDeploymentsForTeamInput = /*@__PURE__*/ Schema.Struct({
  team_id: Schema.Number.pipe(T.PathParam()),
}).pipe(
  T.Http({ method: "GET", path: "/teams/{team_id}/list_local_deployments" }),
) as unknown as Schema.Codec<ListLocalDeploymentsForTeamInput>;

// Output Schema
export interface ListLocalDeploymentsForTeamOutput {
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
}
export const ListLocalDeploymentsForTeamOutput = /*@__PURE__*/ Schema.Struct({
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
}) as unknown as Schema.Codec<ListLocalDeploymentsForTeamOutput>;

// The operation
/**
 * List local deployments
 *
 * Lists the local deployments for a team.
 *
 * @param team_id - Team ID
 */
export const listLocalDeploymentsForTeam = /*@__PURE__*/ API.make(() => ({
  inputSchema: ListLocalDeploymentsForTeamInput,
  outputSchema: ListLocalDeploymentsForTeamOutput,
  errors: [ConvexApiError] as const,
}));
