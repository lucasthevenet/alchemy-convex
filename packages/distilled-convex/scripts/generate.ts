import * as fs from "node:fs/promises";
import * as os from "node:os";
import * as path from "node:path";
import { pathToFileURL } from "node:url";

const DISTILLED_COMMIT = "9873fe27325bdc3b54fe032ce1d747471b2799cd";
const GENERATOR_URL = `https://raw.githubusercontent.com/alchemy-run/distilled/${DISTILLED_COMMIT}/packages/core/scripts/generate-openapi.ts`;

const rootDir = path.resolve(import.meta.dir, "..");
const temporaryDir = await fs.mkdtemp(
  path.join(os.tmpdir(), "distilled-convex-generator-"),
);

try {
  const response = await fetch(GENERATOR_URL);
  if (!response.ok) {
    throw new Error(
      `Failed to fetch pinned Distilled generator: HTTP ${response.status}`,
    );
  }

  let source = await response.text();
  source = source.replace(
    'from "../src/json-patch.ts"',
    'from "@distilled.cloud/core/json-patch"',
  );

  const originalPathParameterRenderer = `const baseSchema =
      schema?.enum && schema.enum.length > 0
        ? renderEnumLiterals(schema.enum, schema.type)
        : schema?.type === "integer" || schema?.type === "number"
          ? "Schema.Number"
          : "Schema.String";`;
  if (!source.includes(originalPathParameterRenderer)) {
    throw new Error("Pinned generator path-parameter hook changed");
  }
  source = source.replace(
    originalPathParameterRenderer,
    "const baseSchema = renderParameterSchema3(schema, spec, ctx);",
  );

  const originalPaginationRenderer = `} else if (subProps.next) {
      outputToken = "pagination.next";
      mode = "cursor";
    } else if (subProps.next_page) {`;
  if (!source.includes(originalPaginationRenderer)) {
    throw new Error("Pinned generator pagination hook changed");
  }
  source = source.replace(
    originalPaginationRenderer,
    `} else if (subProps.next) {
      outputToken = "pagination.next";
      mode = "cursor";
    } else if (subProps.nextCursor) {
      outputToken = "pagination.nextCursor";
      mode = "cursor";
    } else if (subProps.next_page) {`,
  );

  const generatorPath = path.join(temporaryDir, "generate-openapi.ts");
  await fs.writeFile(generatorPath, source);
  const { generateFromOpenAPI } = (await import(
    pathToFileURL(generatorPath).href
  )) as {
    generateFromOpenAPI: (config: {
      specPath: string;
      patchDir: string;
      outputDir: string;
      importPrefix: string;
      clientImport?: string;
      traitsImport?: string;
      sensitiveImport?: string;
      errorsImport?: string;
    }) => void;
  };

  const outputDir = path.join(rootDir, "src/operations");
  await fs.rm(outputDir, { recursive: true, force: true });
  generateFromOpenAPI({
    specPath: path.join(rootDir, "specs/openapi.json"),
    patchDir: path.join(rootDir, "patches"),
    outputDir,
    importPrefix: "..",
    clientImport: "../client",
    traitsImport: "../traits",
    sensitiveImport: "../sensitive",
    errorsImport: "../errors",
  });

  const files = (await fs.readdir(outputDir)).filter(
    (file) => file.endsWith(".ts") && file !== "index.ts",
  );
  for (const file of files) {
    const filePath = path.join(outputDir, file);
    let operation = await fs.readFile(filePath, "utf8");
    operation = operation.replace(
      'import * as T from "../traits.ts";',
      'import * as T from "../traits.ts";\nimport { ConvexApiError } from "../errors.ts";',
    );
    const withError = operation.replace(
      /(\n  outputSchema: [A-Za-z0-9_]+,)/,
      "$1\n  errors: [ConvexApiError] as const,",
    );
    if (withError === operation) {
      throw new Error(`Could not add ConvexApiError to ${file}`);
    }
    await fs.writeFile(filePath, withError);
  }
} finally {
  await fs.rm(temporaryDir, { recursive: true, force: true });
}
