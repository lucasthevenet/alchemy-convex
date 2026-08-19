import * as fs from "node:fs/promises";
import * as path from "node:path";

const SPEC_URL = "https://api.convex.dev/v1/openapi.json";
const rootDir = path.resolve(import.meta.dir, "..");
const outputPath = path.join(rootDir, "specs/openapi.json");

const response = await fetch(SPEC_URL);
if (!response.ok) {
  throw new Error(`Failed to fetch ${SPEC_URL}: HTTP ${response.status}`);
}

const spec = (await response.json()) as unknown;
await fs.mkdir(path.dirname(outputPath), { recursive: true });
await fs.writeFile(outputPath, `${JSON.stringify(spec, null, 2)}\n`);
console.log(`Updated ${path.relative(process.cwd(), outputPath)}`);
