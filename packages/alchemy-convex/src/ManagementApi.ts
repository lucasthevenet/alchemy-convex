import * as Context from "effect/Context";
import * as Data from "effect/Data";
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
import * as Redacted from "effect/Redacted";
import * as FetchHttpClient from "effect/unstable/http/FetchHttpClient";
import { randomUUID } from "node:crypto";
import { Credentials as GeneratedCredentials } from "distilled-convex/Credentials";
import {
  createDeployKey,
  createDeployment,
  createProject,
  deleteDeployKey,
  deleteDeployment as deleteDeploymentOperation,
  deleteProject as deleteProjectOperation,
  getProjectById,
  getTokenDetails,
  listDeployments,
  listProjects,
  platformGetDeployment,
  updateDeployment,
  updateProject,
  type GetProjectByIdOutput,
  type PlatformGetDeploymentOutput,
} from "distilled-convex/Operations";
import { ConvexApiError } from "distilled-convex/Errors";
import type { ConvexOpContext, ConvexOpError } from "distilled-convex/Protocol";
import { Credentials } from "./Credentials.js";

export interface DeploymentKeyLease {
  readonly deployKey: Redacted.Redacted<string>;
  /** Revokes access-token leases. OAuth leases reuse the OAuth grant. */
  readonly release: Effect.Effect<void, ConvexManagementApiError>;
}

export interface LeaseDeploymentKeyInput {
  readonly deploymentName: string;
  readonly keyName?: string;
}

export interface EnsureProjectInput {
  readonly projectId?: number;
  /** Internal ownership state retained across reconciliations. */
  readonly managedProject?: boolean;
  readonly name: string;
}

export interface FindProjectInput {
  readonly name: string;
}

export interface ProjectMetadata {
  readonly projectId: number;
  readonly name: string;
  readonly slug: string;
  readonly teamId: number;
  readonly teamSlug: string;
  readonly defaultProductionDeploymentName: string | null;
}

export interface EnsuredProject {
  readonly projectId: number;
  readonly name: string;
  readonly slug: string;
  readonly teamId: number;
  readonly teamSlug: string;
  readonly defaultProductionDeploymentName: string;
  readonly createdProject: boolean;
  readonly createdDeployment: boolean;
  readonly managedProject: boolean;
}

export type ManagementDeploymentType = "prod" | "dev" | "preview";

/**
 * Preview creation accepts the identifier without its `preview/` namespace,
 * but deployment reads return the fully-qualified reference. Dev references
 * are accepted by the API exactly as supplied.
 */
const deploymentCreateReference = (
  type: ManagementDeploymentType,
  reference: string,
) =>
  type === "preview" && reference.startsWith("preview/")
    ? reference.slice("preview/".length)
    : reference;

export interface EnsureDeploymentInput {
  readonly projectId: number;
  readonly name?: string;
  readonly type: ManagementDeploymentType;
  readonly reference?: string;
  readonly defaultProductionDeploymentName?: string;
  readonly expiresAt?: number;
}

export interface FindDeploymentInput {
  readonly projectId: number;
  readonly type: ManagementDeploymentType;
  readonly reference?: string;
  readonly defaultProductionDeploymentName?: string;
}

export interface DeploymentMetadata {
  readonly deploymentId: number;
  readonly projectId: number;
  readonly name: string;
  readonly type: ManagementDeploymentType;
  readonly reference: string;
  readonly isDefault: boolean;
  readonly url: string;
  readonly expiresAt: number | null;
}

export interface EnsuredDeployment {
  readonly deploymentId: number;
  readonly projectId: number;
  readonly name: string;
  readonly type: ManagementDeploymentType;
  readonly reference: string;
  readonly isDefault: boolean;
  readonly url: string;
  readonly expiresAt: number | null;
  readonly createdDeployment: boolean;
  readonly managedDeployment: boolean;
}

type ProjectResponse = GetProjectByIdOutput;
type GeneratedCloudDeployment = Extract<
  PlatformGetDeploymentOutput,
  { readonly kind: "cloud" }
>;
type DeploymentResponse = Omit<GeneratedCloudDeployment, "deploymentType"> & {
  readonly deploymentType: ManagementDeploymentType;
};

const toProjectMetadata = (project: ProjectResponse): ProjectMetadata => ({
  projectId: project.id,
  name: project.name,
  slug: project.slug,
  teamId: project.teamId,
  teamSlug: project.teamSlug,
  defaultProductionDeploymentName: project.prodDeploymentName ?? null,
});

const toDeploymentMetadata = (
  deployment: DeploymentResponse,
): DeploymentMetadata => ({
  deploymentId: deployment.id,
  projectId: deployment.projectId,
  name: deployment.name,
  type: deployment.deploymentType,
  reference: deployment.reference,
  isDefault: deployment.isDefault,
  url: deployment.deploymentUrl,
  expiresAt: deployment.expiresAt ?? null,
});

const ignoreNotFound = <A>(
  effect: Effect.Effect<A, ConvexManagementApiError>,
): Effect.Effect<A | undefined, ConvexManagementApiError> =>
  effect.pipe(
    Effect.catchTag("ConvexManagementApiError", (error) =>
      error.status === 404 ? Effect.succeed(undefined) : Effect.fail(error),
    ),
  );

export interface ConvexManagementApiOptions {
  readonly apiBaseUrl?: string;
  /** Temporary access-token deploy keys expire even if cleanup cannot run. */
  readonly deployKeyTtlMs?: number;
}

export class ConvexManagementApiError extends Data.TaggedError(
  "ConvexManagementApiError",
)<{
  readonly operation: string;
  readonly message: string;
  readonly status?: number;
  readonly cause?: unknown;
}> {}

const statusByErrorTag: Readonly<Record<string, number>> = {
  BadRequest: 400,
  Unauthorized: 401,
  Forbidden: 403,
  NotFound: 404,
  Conflict: 409,
  UnprocessableEntity: 422,
  Locked: 423,
  TooManyRequests: 429,
  InternalServerError: 500,
  BadGateway: 502,
  ServiceUnavailable: 503,
  GatewayTimeout: 504,
};
const errorTagKey = "_tag";

export class ConvexManagementApi extends Context.Service<
  ConvexManagementApi,
  {
    readonly findProject: (
      input: FindProjectInput,
    ) => Effect.Effect<ProjectMetadata | undefined, ConvexManagementApiError>;
    readonly ensureProject: (
      input: EnsureProjectInput,
    ) => Effect.Effect<EnsuredProject, ConvexManagementApiError>;
    readonly ensureDeployment: (
      input: EnsureDeploymentInput,
    ) => Effect.Effect<EnsuredDeployment, ConvexManagementApiError>;
    readonly findDeployment: (
      input: FindDeploymentInput,
    ) => Effect.Effect<
      DeploymentMetadata | undefined,
      ConvexManagementApiError
    >;
    readonly deleteProject: (
      projectId: number,
    ) => Effect.Effect<void, ConvexManagementApiError>;
    readonly deleteDeployment: (
      deploymentName: string,
    ) => Effect.Effect<void, ConvexManagementApiError>;
    readonly leaseDeploymentKey: (
      input: LeaseDeploymentKeyInput,
    ) => Effect.Effect<DeploymentKeyLease, ConvexManagementApiError>;
  }
>()("alchemy-convex/ConvexManagementApi") {}

export const ConvexManagementApiLive = (
  options: ConvexManagementApiOptions = {},
) =>
  Layer.effect(
    ConvexManagementApi,
    Effect.gen(function* () {
      const credentials = yield* Credentials;
      const apiBaseUrl = (
        options.apiBaseUrl ?? "https://api.convex.dev/v1"
      ).replace(/\/$/, "");
      const ttlMs = Math.max(
        options.deployKeyTtlMs ?? 60 * 60 * 1000,
        30 * 60 * 1000 + 1_000,
      );
      const generatedLayer = Layer.mergeAll(
        FetchHttpClient.layer,
        Layer.succeed(FetchHttpClient.Fetch, globalThis.fetch),
        Layer.succeed(
          GeneratedCredentials,
          credentials.pipe(
            Effect.map((resolved) => ({
              accessToken: resolved.accessToken,
              apiBaseUrl,
            })),
          ),
        ),
      );
      const call = <A>(
        operation: string,
        effect: Effect.Effect<A, ConvexOpError, ConvexOpContext>,
      ): Effect.Effect<A, ConvexManagementApiError> =>
        effect.pipe(
          Effect.provide(generatedLayer),
          Effect.mapError((cause) => {
            const status =
              cause instanceof ConvexApiError
                ? cause.status
                : statusByErrorTag[cause[errorTagKey]];
            return new ConvexManagementApiError({
              operation,
              message: cause.message,
              ...(status === undefined ? {} : { status }),
              cause,
            });
          }),
        );
      const cloudDeployment = (
        operation: string,
        deployment: PlatformGetDeploymentOutput,
      ): Effect.Effect<DeploymentResponse, ConvexManagementApiError> =>
        deployment.kind === "cloud" && deployment.deploymentType !== "custom"
          ? Effect.succeed(deployment as DeploymentResponse)
          : Effect.fail(
              new ConvexManagementApiError({
                operation,
                message:
                  deployment.kind === "local"
                    ? `Convex returned local deployment ${deployment.name} where a cloud deployment was required.`
                    : `Convex returned unsupported custom deployment ${deployment.name}.`,
              }),
            );

      return ConvexManagementApi.of({
        findProject: (input) =>
          Effect.gen(function* () {
            const tokenDetails = yield* call(
              "get token details",
              getTokenDetails({}),
            );
            let projectId: number | undefined;

            if (tokenDetails.type === "projectToken") {
              projectId = tokenDetails.projectId;
            } else {
              const projects = yield* call(
                "list projects",
                listProjects({
                  team_id: tokenDetails.teamId,
                  limit: 100,
                  q: input.name,
                }),
              );
              projectId = projects.items.find(
                (project) =>
                  project.name === input.name || project.slug === input.name,
              )?.id;
            }

            if (projectId === undefined) return undefined;
            const project = yield* ignoreNotFound(
              call("get project", getProjectById({ project_id: projectId })),
            );
            return project === undefined
              ? undefined
              : toProjectMetadata(project);
          }),
        ensureProject: (input) =>
          Effect.gen(function* () {
            const tokenDetails = yield* call(
              "get token details",
              getTokenDetails({}),
            );

            let projectId = input.projectId;
            let createdProject = false;
            let managedProject = input.managedProject ?? false;
            let createdDeploymentName: string | undefined;
            if (
              projectId === undefined &&
              tokenDetails.type === "projectToken"
            ) {
              projectId = tokenDetails.projectId;
            }

            if (projectId === undefined) {
              managedProject = true;
              const inferredTeamId =
                tokenDetails.type === "teamToken"
                  ? tokenDetails.teamId
                  : undefined;
              const teamId = inferredTeamId;
              if (teamId === undefined) {
                return yield* new ConvexManagementApiError({
                  operation: "ensure project",
                  message:
                    "A team-scoped access token or explicit teamId is required to create a Convex project.",
                });
              }
              const projects = yield* call(
                "list projects",
                listProjects({
                  team_id: teamId,
                  limit: 100,
                  q: input.name,
                }),
              );
              const existing = projects.items.find(
                (project) =>
                  project.name === input.name || project.slug === input.name,
              );
              if (existing !== undefined) {
                projectId = existing.id;
              } else {
                const created = yield* call(
                  "create project",
                  createProject({
                    team_id: teamId,
                    projectName: input.name,
                    deploymentType: "prod",
                  }),
                );
                projectId = created.id;
                createdDeploymentName = created.deploymentName ?? undefined;
                createdProject = true;
              }
            }

            let project = yield* call(
              "get project",
              getProjectById({ project_id: projectId }),
            );
            if (managedProject && project.name !== input.name) {
              project = yield* call(
                "rename project",
                updateProject({
                  project_id: project.id,
                  name: input.name,
                }),
              );
            }

            let deploymentName =
              project.prodDeploymentName ?? createdDeploymentName;
            let createdDeployment = createdDeploymentName !== undefined;
            if (deploymentName === undefined) {
              const created = yield* call(
                "create production deployment",
                createDeployment({
                  project_id: project.id,
                  type: "prod",
                  isDefault: true,
                }),
              );
              const deployment = yield* cloudDeployment(
                "create production deployment",
                created,
              );
              deploymentName = deployment.name;
              createdDeployment = true;
            }

            return {
              projectId: project.id,
              name: project.name,
              slug: project.slug,
              teamId: project.teamId,
              teamSlug: project.teamSlug,
              defaultProductionDeploymentName: deploymentName,
              createdProject,
              createdDeployment,
              managedProject,
            };
          }),
        findDeployment: (input) =>
          Effect.gen(function* () {
            let deployment: DeploymentResponse | undefined;

            if (
              input.type === "prod" &&
              input.defaultProductionDeploymentName !== undefined
            ) {
              deployment = yield* ignoreNotFound(
                call(
                  "get deployment",
                  platformGetDeployment({
                    deployment_name: input.defaultProductionDeploymentName,
                  }),
                ).pipe(
                  Effect.flatMap((candidate) =>
                    cloudDeployment("get deployment", candidate),
                  ),
                ),
              );
            } else {
              const candidates = yield* call(
                "list deployments",
                listDeployments({
                  project_id: input.projectId,
                  deploymentType: input.type,
                }),
              );
              const deployments = candidates.filter(
                (candidate): candidate is DeploymentResponse =>
                  candidate.kind === "cloud" &&
                  candidate.deploymentType !== "custom",
              );
              deployment =
                input.type === "prod"
                  ? deployments.find((candidate) => candidate.isDefault)
                  : deployments.find(
                      (candidate) => candidate.reference === input.reference,
                    );
            }

            if (
              deployment === undefined ||
              deployment.projectId !== input.projectId
            ) {
              return undefined;
            }
            return toDeploymentMetadata(deployment);
          }),
        ensureDeployment: (input) =>
          Effect.gen(function* () {
            const getDeployment = (name: string) =>
              call(
                "get deployment",
                platformGetDeployment({ deployment_name: name }),
              ).pipe(
                Effect.flatMap((candidate) =>
                  cloudDeployment("get deployment", candidate),
                ),
              );

            let deployment: DeploymentResponse;
            let createdDeployment = false;
            let managedDeployment = false;

            const cleanupFailedCreate = (candidate: DeploymentResponse) =>
              createdDeployment
                ? ignoreNotFound(
                    call(
                      "clean up invalid deployment",
                      deleteDeploymentOperation({
                        deployment_name: candidate.name,
                      }),
                    ),
                  ).pipe(Effect.asVoid)
                : Effect.void;

            if (input.name !== undefined) {
              deployment = yield* getDeployment(input.name);
            } else if (
              input.type === "prod" &&
              input.defaultProductionDeploymentName !== undefined
            ) {
              deployment = yield* getDeployment(
                input.defaultProductionDeploymentName,
              );
            } else {
              if (input.reference === undefined) {
                return yield* new ConvexManagementApiError({
                  operation: "ensure deployment",
                  message: `A reference is required to create a ${input.type} deployment.`,
                });
              }

              managedDeployment = true;

              const candidates = yield* call(
                "list deployments",
                listDeployments({
                  project_id: input.projectId,
                  deploymentType: input.type,
                }),
              );
              const deployments = candidates.filter(
                (candidate): candidate is DeploymentResponse =>
                  candidate.kind === "cloud" &&
                  candidate.deploymentType !== "custom",
              );
              const existing = deployments.find(
                (candidate) => candidate.reference === input.reference,
              );
              if (existing !== undefined) {
                return yield* new ConvexManagementApiError({
                  operation: "ensure deployment",
                  message:
                    `Convex deployment ${existing.name} already exists for reference ${input.reference}. ` +
                    "Adopt it explicitly with --adopt or adopt().",
                });
              } else {
                const created = yield* call(
                  "create deployment",
                  createDeployment({
                    project_id: input.projectId,
                    type: input.type,
                    reference: deploymentCreateReference(
                      input.type,
                      input.reference,
                    ),
                    ...(input.type === "dev" ? { isDefault: false } : {}),
                    ...(input.expiresAt === undefined
                      ? {}
                      : { expiresAt: input.expiresAt }),
                  }),
                );
                deployment = yield* cloudDeployment(
                  "create deployment",
                  created,
                );
                createdDeployment = true;
              }
            }

            if (deployment.projectId !== input.projectId) {
              yield* cleanupFailedCreate(deployment);
              return yield* new ConvexManagementApiError({
                operation: "ensure deployment",
                message: `Convex deployment ${deployment.name} belongs to project ${deployment.projectId}, not project ${input.projectId}.`,
              });
            }
            if (deployment.deploymentType !== input.type) {
              yield* cleanupFailedCreate(deployment);
              return yield* new ConvexManagementApiError({
                operation: "ensure deployment",
                message: `Convex deployment ${deployment.name} has type ${deployment.deploymentType}, not ${input.type}.`,
              });
            }
            if (
              input.reference !== undefined &&
              deployment.reference !== input.reference
            ) {
              yield* cleanupFailedCreate(deployment);
              return yield* new ConvexManagementApiError({
                operation: "ensure deployment",
                message: `Convex deployment ${deployment.name} has reference ${deployment.reference}, not ${input.reference}.`,
              });
            }
            if (
              input.expiresAt !== undefined &&
              deployment.expiresAt !== input.expiresAt
            ) {
              yield* call(
                "update deployment expiration",
                updateDeployment({
                  deployment_name: deployment.name,
                  expiresAt: input.expiresAt,
                }),
              );
              deployment = { ...deployment, expiresAt: input.expiresAt };
            }

            return {
              deploymentId: deployment.id,
              projectId: deployment.projectId,
              name: deployment.name,
              type: deployment.deploymentType,
              reference: deployment.reference,
              isDefault: deployment.isDefault,
              url: deployment.deploymentUrl,
              expiresAt: deployment.expiresAt ?? null,
              createdDeployment,
              managedDeployment,
            };
          }),
        deleteProject: (projectId) =>
          ignoreNotFound(
            call(
              "delete project",
              deleteProjectOperation({ project_id: projectId }),
            ),
          ).pipe(Effect.asVoid),
        deleteDeployment: (deploymentName) =>
          ignoreNotFound(
            call(
              "delete deployment",
              deleteDeploymentOperation({ deployment_name: deploymentName }),
            ),
          ).pipe(Effect.asVoid),
        leaseDeploymentKey: (input) =>
          Effect.gen(function* () {
            const resolved = yield* credentials;
            const keyName =
              input.keyName ??
              `alchemy-${Date.now()}-${randomUUID().slice(0, 8)}`;
            const response = yield* call(
              "create deploy key",
              createDeployKey({
                deployment_name: input.deploymentName,
                name: keyName,
                ...(resolved.type === "accessToken"
                  ? {
                      allowedActions: [
                        "deployment:deploy",
                        "deployment:env:view",
                        "deployment:env:write",
                      ],
                      expiresAt: Date.now() + ttlMs,
                    }
                  : {}),
              }),
            );

            const deployKey = response.deployKey;
            const release =
              resolved.type === "oauth"
                ? Effect.void
                : call(
                    "delete deploy key",
                    deleteDeployKey({
                      deployment_name: input.deploymentName,
                      id: Redacted.value(response.deployKey),
                    }),
                  );
            return { deployKey, release };
          }),
      });
    }),
  );
