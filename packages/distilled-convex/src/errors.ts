import * as Category from "@distilled.cloud/core/category";
import * as Schema from "effect/Schema";

export {
  API_ERRORS,
  BadGateway,
  BadRequest,
  ConfigError,
  Conflict,
  DEFAULT_ERRORS,
  Forbidden,
  GatewayTimeout,
  HTTP_STATUS_MAP,
  InternalServerError,
  Locked,
  NotFound,
  ServiceUnavailable,
  TooManyRequests,
  Unauthorized,
  UnprocessableEntity,
} from "@distilled.cloud/core/errors";
export type { DefaultErrors } from "@distilled.cloud/core/errors";

/** An HTTP error that was not mapped to one of the shared status classes. */
export class ConvexApiError extends Schema.TaggedError<ConvexApiError>()(
  "ConvexApiError",
  {
    status: Schema.Number,
    message: Schema.String,
    body: Schema.Unknown,
  },
) {}

/** A successful response that did not conform to the published API model. */
export class ConvexParseError extends Schema.TaggedError<ConvexParseError>()(
  "ConvexParseError",
  {
    body: Schema.Unknown,
    cause: Schema.Unknown,
  },
).pipe(Category.withParseError) {}
