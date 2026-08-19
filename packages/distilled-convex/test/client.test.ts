import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
import * as Redacted from "effect/Redacted";
import * as Stream from "effect/Stream";
import * as FetchHttpClient from "effect/unstable/http/FetchHttpClient";
import { afterEach, describe, expect, it, vi } from "vitest";
import { fromToken } from "../src/credentials.ts";
import {
  createDeployKey,
  getProjectById,
  listProjects,
} from "../src/operations/index.ts";

const clientLayer = (fetch: typeof globalThis.fetch) =>
  Layer.mergeAll(
    FetchHttpClient.layer,
    Layer.succeed(FetchHttpClient.Fetch, fetch),
    fromToken({
      accessToken: "team:test|secret",
      apiBaseUrl: "https://api.example.test/v1/",
    }),
  );

const projectFixture = (id: number) => ({
  id,
  name: `project-${id}`,
  slug: `project-${id}`,
  teamId: 7,
  teamSlug: "alchemy-team",
  createTime: 1_700_000_000_000,
});

afterEach(() => vi.restoreAllMocks());

describe.sequential("generated Convex client", () => {
  it("renders referenced path parameters and bearer authorization", async () => {
    const fetchMock = vi.fn<typeof globalThis.fetch>(async () =>
      Promise.resolve(
        new Response(
          JSON.stringify({
            id: 42,
            name: "backend",
            slug: "backend",
            teamId: 7,
            teamSlug: "alchemy-team",
            createTime: 1_700_000_000_000,
          }),
          { status: 200 },
        ),
      ),
    );

    const project = await Effect.runPromise(
      getProjectById({ project_id: 42 }).pipe(
        Effect.provide(clientLayer(fetchMock)),
      ),
    );

    expect(project.id).toBe(42);
    expect(String(fetchMock.mock.calls[0]![0])).toBe(
      "https://api.example.test/v1/projects/42",
    );
    expect(
      (fetchMock.mock.calls[0]![1]!.headers as Record<string, string>)
        .authorization,
    ).toBe("Bearer team:test|secret");
  });

  it("redacts generated secret outputs", async () => {
    const fetchMock = vi.fn<typeof globalThis.fetch>(async () =>
      Promise.resolve(
        new Response(JSON.stringify({ deployKey: "prod:fox|secret" }), {
          status: 200,
        }),
      ),
    );

    const result = await Effect.runPromise(
      createDeployKey({
        deployment_name: "happy-fox-123",
        name: "ci",
      }).pipe(Effect.provide(clientLayer(fetchMock))),
    );

    expect(Redacted.value(result.deployKey)).toBe("prod:fox|secret");
    expect(String(result.deployKey)).toBe("<redacted>");
  });

  it("follows pagination.nextCursor when streaming items", async () => {
    const fetchMock = vi.fn<typeof globalThis.fetch>(
      async (input: string | URL | Request) => {
        const url = new URL(String(input));
        const cursor = url.searchParams.get("cursor");

        return Promise.resolve(
          new Response(
            JSON.stringify(
              cursor === null
                ? {
                    items: [projectFixture(2)],
                    pagination: { hasMore: true, nextCursor: "page-2" },
                  }
                : {
                    items: [projectFixture(1)],
                    pagination: { hasMore: false, nextCursor: null },
                  },
            ),
            { status: 200 },
          ),
        );
      },
    );

    const items = await Effect.runPromise(
      listProjects
        .items({ team_id: 7, limit: 1 })
        .pipe(Stream.runCollect, Effect.provide(clientLayer(fetchMock))),
    );

    expect(Array.from(items, (project) => project.id)).toEqual([2, 1]);
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(String(fetchMock.mock.calls[1]![0])).toContain("cursor=page-2");
  });
});
