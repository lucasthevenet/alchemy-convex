import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { ConvexApiError } from "../errors.ts";

// Input Schema
export interface ListCustomDomainsInput {
  deployment_name: string;
}
export const ListCustomDomainsInput = /*@__PURE__*/ Schema.Struct({
  deployment_name: Schema.String.pipe(T.PathParam()),
}).pipe(
  T.Http({
    method: "GET",
    path: "/deployments/{deployment_name}/custom_domains",
  }),
) as unknown as Schema.Codec<ListCustomDomainsInput>;

// Output Schema
export interface ListCustomDomainsOutput {
  domains: ReadonlyArray<{
    creationTime: number;
    deploymentName: string;
    requestDestination: "convexCloud" | "convexSite";
    domain: string;
    verificationTime?: number | null;
  }>;
}
export const ListCustomDomainsOutput = /*@__PURE__*/ Schema.Struct({
  domains: Schema.Array(
    Schema.Struct({
      creationTime: Schema.Number,
      deploymentName: Schema.String,
      requestDestination: Schema.Literals(["convexCloud", "convexSite"]),
      domain: Schema.String,
      verificationTime: Schema.optional(Schema.NullOr(Schema.Number)),
    }),
  ),
}) as unknown as Schema.Codec<ListCustomDomainsOutput>;

// The operation
/**
 * List custom domains
 *
 * Get all custom domains configured for a deployment.
 *
 * @param deployment_name - Deployment name
 */
export const listCustomDomains = /*@__PURE__*/ API.make(() => ({
  inputSchema: ListCustomDomainsInput,
  outputSchema: ListCustomDomainsOutput,
  errors: [ConvexApiError] as const,
}));
