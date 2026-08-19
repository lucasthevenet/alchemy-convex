import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { ConvexApiError } from "../errors.ts";

// Input Schema
export interface DeleteCustomDomainInput {
  deployment_name: string;
  requestDestination: "convexCloud" | "convexSite";
  domain: string;
}
export const DeleteCustomDomainInput = /*@__PURE__*/ Schema.Struct({
  deployment_name: Schema.String.pipe(T.PathParam()),
  requestDestination: Schema.Literals(["convexCloud", "convexSite"]),
  domain: Schema.String,
}).pipe(
  T.Http({
    method: "POST",
    path: "/deployments/{deployment_name}/delete_custom_domain",
  }),
) as unknown as Schema.Codec<DeleteCustomDomainInput>;

// Output Schema
export type DeleteCustomDomainOutput = void;
export const DeleteCustomDomainOutput =
  /*@__PURE__*/ Schema.Void as unknown as Schema.Codec<DeleteCustomDomainOutput>;

// The operation
/**
 * Delete custom domain
 *
 * Remove a custom domain from a deployment.
 *
 * @param deployment_name - Deployment name
 */
export const deleteCustomDomain = /*@__PURE__*/ API.make(() => ({
  inputSchema: DeleteCustomDomainInput,
  outputSchema: DeleteCustomDomainOutput,
  errors: [ConvexApiError] as const,
}));
