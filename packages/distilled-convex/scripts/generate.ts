#!/usr/bin/env bun
import type { SdkSpec } from "@distilled.cloud/core/codegen/generator";
import { runGeneratorCli } from "@distilled.cloud/core/codegen/cli";
import {
  ERROR_MATCHERS_TRAIT,
  NULLABLE_TRAIT,
  RAW_RESPONSE_TRAIT,
} from "@distilled.cloud/core/codegen/openapi";

const makeConvexSpec = (): SdkSpec => {
  const aliases: Array<{ op: string; input: string; output: string }> = [];

  return {
    nullableTrait: NULLABLE_TRAIT,
    errorMatchersTrait: ERROR_MATCHERS_TRAIT,
    extraBindings: [
      {
        trait: RAW_RESPONSE_TRAIT,
        binding: "rawResponse",
        pipe: "T.RawResponse()",
        rootPipe: "T.RawResponseRoot()",
      },
    ],
    memberTraitPipes: {
      "smithy.api#sensitive": "T.SensitiveValue",
    },
    memberTsType: (member) =>
      "smithy.api#sensitive" in member.traits
        ? `Redacted.Redacted<string>${member.nullable ? " | null" : ""}`
        : undefined,
    union: ({ name, caseTargets, tsRef }) => [
      `export type ${name} = ${caseTargets.map(tsRef).join(" | ") || "unknown"};`,
      `export const ${name} = /*@__PURE__*/ S.Unknown as any as S.Schema<${name}>;\n`,
    ],
    paginationProfiles: {
      cursor: { strategy: "paginateCursor", itemsFallback: "items" },
    },
    operationDecl: {
      contextType: "ConvexOpContext",
      commonErrorType: "ConvexOpError",
      commonErrorClasses: ["ConvexApiError"],
      protocol: "ConvexProtocol",
      retry: "Retry.Retry",
      extraConfig: (context) => {
        aliases.push({
          op: context.opName,
          input: context.inputName,
          output: context.outputName,
        });
        return [];
      },
    },
    sourceNote: ".generated-specs (specs/openapi.json)",
    footer: () => {
      if (aliases.length === 0) return [];
      const lines = ["// Compatibility aliases for the v0 generated surface."];
      for (const alias of aliases) {
        if (`${alias.op}Input` !== alias.input) {
          lines.push(`export type ${alias.op}Input = ${alias.input};`);
        }
        if (`${alias.op}Output` !== alias.output) {
          lines.push(`export type ${alias.op}Output = ${alias.output};`);
        }
      }
      lines.push("");
      return lines;
    },
    postProcess: (code) =>
      code.includes("Redacted.Redacted<")
        ? code.replace(
            `import * as S from "@distilled.cloud/core/schema";\n`,
            `import * as S from "@distilled.cloud/core/schema";\nimport * as Redacted from "effect/Redacted";\n`,
          )
        : code,
  };
};

runGeneratorCli({
  description: "Generate the Convex Effect SDK from the Smithy model",
  root: `${import.meta.dir}/..`,
  patchesDir: false,
  spec: () => makeConvexSpec(),
});
