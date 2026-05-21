/**
 * Docker SDK Code Generator
 *
 * Uses the shared OpenAPI generator from sdk-core to generate operations
 * from the Moby (Docker Engine) Swagger 2.0 spec.
 *
 * The Moby spec is shipped as Swagger 2.0 YAML at
 * `specs/docker/api/swagger.yaml`. The shared generator (which natively
 * handles Swagger 2.0 alongside OpenAPI 3.x) consumes JSON, so we parse
 * the YAML and pipe it through a temporary JSON file — same pattern as
 * `packages/coinbase/scripts/generate.ts`.
 *
 * The Docker spec uses dashed query/body field names (e.g. `keep-storage`,
 * `one-shot`, `shared-size`). The shared OpenAPI generator does not quote
 * dashed property keys on Struct fields, producing invalid TypeScript;
 * the post-processing pass below rewrites them to quoted strings (same
 * fix as `packages/axiom/scripts/generate.ts`).
 *
 * Streaming endpoints (build, pull, push, events, logs, attach) emit
 * NDJSON or raw byte streams. The generator produces the standard request
 * binding for them; runtime-side handling of streamed responses is wired
 * up in follow-up migration phases.
 */
import * as fs from "fs";
import * as path from "path";
import YAML from "yaml";
import { generateFromOpenAPI } from "@distilled.cloud/core/openapi/generate";

const rootDir = path.join(import.meta.dir, "..");

// Convert Swagger YAML to JSON for the generator.
const yamlPath = path.join(rootDir, "specs/docker/api/swagger.yaml");
const jsonPath = path.join(rootDir, "specs/docker/api/swagger.json");
const yamlContent = fs.readFileSync(yamlPath, "utf-8");
const spec = YAML.parse(yamlContent);
fs.writeFileSync(jsonPath, JSON.stringify(spec, null, 2));

const outputDir = path.join(rootDir, "src/operations");

try {
  generateFromOpenAPI({
    specPath: jsonPath,
    patchDir: path.join(rootDir, "patches"),
    outputDir,
    importPrefix: "..",
    clientImport: "../client",
    traitsImport: "../traits",
    sensitiveImport: "../sensitive",
    errorsImport: "../errors",
    includeOperationErrors: true,
    skipDeprecated: true,
  });
} finally {
  // Clean up temporary JSON file
  if (fs.existsSync(jsonPath)) fs.unlinkSync(jsonPath);
}

/**
 * Post-process generated files to quote dashed property keys.
 *
 * The shared OpenAPI generator emits Schema.Struct fields like
 *
 *     keep-storage: Schema.optional(Schema.Number),
 *
 * which is invalid TS. Rewrite to a quoted key.
 */
function quoteDashedKeys(content: string): string {
  return content.replace(
    /^(\s+)([A-Za-z_$][A-Za-z0-9_$-]*-[A-Za-z0-9_$-]+)(\??:\s)/gm,
    (_m, lead, name, trail) => `${lead}"${name}"${trail}`,
  );
}

for (const entry of fs.readdirSync(outputDir)) {
  if (!entry.endsWith(".ts")) continue;
  const full = path.join(outputDir, entry);
  const before = fs.readFileSync(full, "utf-8");
  const after = quoteDashedKeys(before);
  if (after !== before) fs.writeFileSync(full, after);
}
