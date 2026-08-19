# distilled-convex

An Effect-native client generated from the official
[Convex Management API OpenAPI specification](https://api.convex.dev/v1/openapi.json)
using the Distilled v1 Smithy code-generation and protocol runtime.

## Usage

```ts
import { Effect, Layer } from "effect";
import * as FetchHttpClient from "effect/unstable/http/FetchHttpClient";
import { fromToken } from "distilled-convex/Credentials";
import { listProjects } from "distilled-convex/Operations";

const program = listProjects({ team_id: 42, limit: 100 });

await Effect.runPromise(
  program.pipe(
    Effect.provide(
      Layer.mergeAll(
        FetchHttpClient.layer,
        fromToken({ accessToken: "team:example|secret" }),
      ),
    ),
  ),
);
```

## Updating the generated API

The OpenAPI document is committed so normal builds are deterministic:

```sh
bun run specs:fetch
bun run generate
```

Generation follows Distilled v1's two-stage provider pipeline:

1. `scripts/convert.ts` applies the local OpenAPI patches and converts the
   document into `.generated-specs/convex.json`.
2. `scripts/generate.ts` compiles that Smithy model into the generated Convex
   service and flat `Operations` surface.

The small conversion wrapper adds support for Convex's nested
`pagination.nextCursor` convention without renaming the API field. Sensitive
credentials are modeled as `Redacted` values by the generated protocol.
