import * as Category from "@distilled.cloud/core/category";
import * as Schema from "effect/Schema";

/** An HTTP error returned by the Convex Management API. */
export class ConvexApiError extends Schema.TaggedErrorClass<ConvexApiError>()(
  "ConvexApiError",
  {
    status: Schema.Number,
    message: Schema.String,
    body: Schema.Unknown,
  },
) {}

/** A successful response that did not conform to the published OpenAPI schema. */
export class ConvexParseError extends Schema.TaggedErrorClass<ConvexParseError>()(
  "ConvexParseError",
  {
    body: Schema.Unknown,
    cause: Schema.Unknown,
  },
).pipe(Category.withParseError) {}
