# distilled-convex

An Effect-native client generated from the official
[Convex Management API OpenAPI specification](https://api.convex.dev/v1/openapi.json).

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

Generation uses a commit-pinned copy of Distilled's OpenAPI generator. The
wrapper applies local JSON patches, resolves referenced numeric path
parameters, supports Convex cursor pagination, and marks generated credentials
as redacted values.
