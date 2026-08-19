import * as Schema from "effect/Schema";
import { API } from "../client.ts";
import * as T from "../traits.ts";
import { ConvexApiError } from "../errors.ts";

// Input Schema
export interface ListTeamMembersInput {
  team_id: number;
}
export const ListTeamMembersInput = /*@__PURE__*/ Schema.Struct({
  team_id: Schema.Number.pipe(T.PathParam()),
}).pipe(
  T.Http({ method: "GET", path: "/teams/{team_id}/list_members" }),
) as unknown as Schema.Codec<ListTeamMembersInput>;

// Output Schema
export interface ListTeamMembersOutput {
  items: ReadonlyArray<{
    id: number;
    name?: string | null;
    email: string;
    role: "admin" | "developer" | "custom";
    customRoles?: ReadonlyArray<{ id: number; name: string }> | null;
  }>;
}
export const ListTeamMembersOutput = /*@__PURE__*/ Schema.Struct({
  items: Schema.Array(
    Schema.Struct({
      id: Schema.Number,
      name: Schema.optional(Schema.NullOr(Schema.String)),
      email: Schema.String,
      role: Schema.Literals(["admin", "developer", "custom"]),
      customRoles: Schema.optional(
        Schema.NullOr(
          Schema.Array(
            Schema.Struct({
              id: Schema.Number,
              name: Schema.String,
            }),
          ),
        ),
      ),
    }),
  ),
}) as unknown as Schema.Codec<ListTeamMembersOutput>;

// The operation
/**
 * List team members
 *
 * List the members of the given team.
 *
 * @param team_id - Team ID
 */
export const listTeamMembers = /*@__PURE__*/ API.make(() => ({
  inputSchema: ListTeamMembersInput,
  outputSchema: ListTeamMembersOutput,
  errors: [ConvexApiError] as const,
}));
