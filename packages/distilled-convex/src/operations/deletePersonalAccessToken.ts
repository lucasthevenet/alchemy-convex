import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { ConvexApiError } from "../errors.ts";

// Input Schema
export interface DeletePersonalAccessTokenInput {
  id: string;
}
export const DeletePersonalAccessTokenInput = /*@__PURE__*/ Schema.Struct({
  id: Schema.String,
}).pipe(
  T.Http({ method: "POST", path: "/delete_personal_access_token" }),
) as unknown as Schema.Codec<DeletePersonalAccessTokenInput>;

// Output Schema
export type DeletePersonalAccessTokenOutput = void;
export const DeletePersonalAccessTokenOutput =
  /*@__PURE__*/ Schema.Void as unknown as Schema.Codec<DeletePersonalAccessTokenOutput>;

// The operation
/**
 * Delete personal access token
 *
 * Deletes a personal access token for the authenticated user. The `id` in the
 * request body can be the encoded token secret or the name of the token.
 */
export const deletePersonalAccessToken = /*@__PURE__*/ API.make(() => ({
  inputSchema: DeletePersonalAccessTokenInput,
  outputSchema: DeletePersonalAccessTokenOutput,
  errors: [ConvexApiError] as const,
}));
