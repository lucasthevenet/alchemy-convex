#!/usr/bin/env bun
import { runOpenApiConvert } from "@distilled.cloud/core/codegen/openapi-cli";
import * as fs from "node:fs/promises";
import * as path from "node:path";

const root = path.resolve(import.meta.dir, "..");
const modelPath = path.join(root, ".generated-specs/convex.json");

await runOpenApiConvert({
  root,
  specs: [{ name: "convex", specPath: "specs/openapi.json" }],
  options: {
    namespace: "dev.convex.api",
    serviceName: "Convex",
    defaultErrorStatuses: ["401", "429", "500", "502", "503", "504"],
    skipDeprecated: true,
  },
});

// Distilled v1 detects nested pagination.cursor/next but Convex calls its
// cursor `pagination.nextCursor`. Add the equivalent Smithy trait after
// conversion while preserving Convex's public response field name.
const model = JSON.parse(await fs.readFile(modelPath, "utf8")) as {
  shapes: Record<string, SmithyShape>;
};

interface SmithyShape {
  readonly type?: string;
  readonly input?: { readonly target?: string };
  readonly output?: { readonly target?: string };
  readonly members?: Record<string, { readonly target?: string }>;
  traits?: Record<string, unknown>;
}

const hasMember = (target: string | undefined, member: string): boolean =>
  target !== undefined && model.shapes[target]?.members?.[member] !== undefined;

let paginated = 0;
for (const shape of Object.values(model.shapes)) {
  if (shape.type !== "operation") continue;
  const inputTarget = shape.input?.target;
  const outputTarget = shape.output?.target;
  if (!hasMember(inputTarget, "cursor") || outputTarget === undefined) continue;

  const output = model.shapes[outputTarget];
  const paginationTarget = output?.members?.pagination?.target;
  if (!hasMember(paginationTarget, "nextCursor")) continue;

  const items = Object.entries(output?.members ?? {}).find(
    ([name, member]) =>
      name !== "pagination" &&
      model.shapes[member.target ?? ""]?.type === "list",
  )?.[0];
  if (items === undefined) continue;

  shape.traits ??= {};
  shape.traits["smithy.api#paginated"] = {
    inputToken: "cursor",
    outputToken: "pagination.nextCursor",
    items,
    mode: "cursor",
  };
  paginated++;
}

if (paginated === 0) {
  throw new Error("No Convex cursor-paginated operations were detected");
}

await fs.writeFile(modelPath, `${JSON.stringify(model, null, 2)}\n`);
console.log(
  `   ✅ added Convex cursor pagination to ${paginated} operation(s)`,
);
