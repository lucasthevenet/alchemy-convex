import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { ConvexApiError } from "../errors.ts";

// Input Schema
export interface CreateCustomDomainInput {
  deployment_name: string;
  requestDestination: "convexCloud" | "convexSite";
  domain: string;
}
export const CreateCustomDomainInput = /*@__PURE__*/ Schema.Struct({
  deployment_name: Schema.String.pipe(T.PathParam()),
  requestDestination: Schema.Literals(["convexCloud", "convexSite"]),
  domain: Schema.String,
}).pipe(
  T.Http({
    method: "POST",
    path: "/deployments/{deployment_name}/create_custom_domain",
  }),
) as unknown as Schema.Codec<CreateCustomDomainInput>;

// Output Schema
export type CreateCustomDomainOutput = void;
export const CreateCustomDomainOutput =
  /*@__PURE__*/ Schema.Void as unknown as Schema.Codec<CreateCustomDomainOutput>;

// The operation
/**
 * Create custom domain
 *
 * @param deployment_name - Deployment name
 */
export const createCustomDomain = /*@__PURE__*/ API.make(() => ({
  inputSchema: CreateCustomDomainInput,
  outputSchema: CreateCustomDomainOutput,
  errors: [ConvexApiError] as const,
}));
