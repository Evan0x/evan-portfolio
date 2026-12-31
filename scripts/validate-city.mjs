import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

import ts from "typescript";

const require = createRequire(import.meta.url);
const sourceRoot = resolve("src/config/city");
const outputRoot = mkdtempSync(join(tmpdir(), "neo-city-layout-"));

try {
  const program = ts.createProgram([join(sourceRoot, "generateCityLayout.ts")], {
    module: ts.ModuleKind.CommonJS,
    moduleResolution: ts.ModuleResolutionKind.Node10,
    target: ts.ScriptTarget.ES2020,
    rootDir: sourceRoot,
    outDir: outputRoot,
    strict: true,
    skipLibCheck: true,
    types: [],
    noEmitOnError: true,
  });
  const diagnostics = ts.getPreEmitDiagnostics(program);
  const result = program.emit();
  const errors = [...diagnostics, ...result.diagnostics];
  if (errors.length > 0) {
    throw new Error(ts.formatDiagnosticsWithColorAndContext(errors, {
      getCanonicalFileName: (name) => name,
      getCurrentDirectory: process.cwd,
      getNewLine: () => "\n",
    }));
  }

  const { cityLayout, generateCityLayout } = require(join(outputRoot, "generateCityLayout.js"));
  const { cityConfig } = require(join(outputRoot, "cityConfig.js"));
  const { landmarkIds } = require(join(outputRoot, "buildingRegistry.js"));

  assert.deepEqual(generateCityLayout(cityConfig), cityLayout, "same seed must reproduce the layout");
  assert.equal(cityLayout.buildings.length, 45, "five landmarks and forty generated buildings expected");
  assert.deepEqual(cityLayout.buildings.filter((building) => building.kind === "landmark").map((building) => building.id), landmarkIds);
  assert.equal(new Set(cityLayout.buildings.map((building) => building.id)).size, cityLayout.buildings.length);

  const differentSeed = generateCityLayout({ ...cityConfig, seed: cityConfig.seed + 1 });
  assert.notDeepEqual(
    cityLayout.buildings.filter((building) => building.kind === "procedural"),
    differentSeed.buildings.filter((building) => building.kind === "procedural"),
    "changing the seed must change procedural buildings",
  );

  for (let first = 0; first < cityLayout.buildings.length; first += 1) {
    for (let second = first + 1; second < cityLayout.buildings.length; second += 1) {
      const a = cityLayout.buildings[first];
      const b = cityLayout.buildings[second];
      const overlapX = Math.abs(a.position.x - b.position.x) < (a.dimensions.width + b.dimensions.width) / 2;
      const overlapZ = Math.abs(a.position.z - b.position.z) < (a.dimensions.depth + b.dimensions.depth) / 2;
      assert.equal(overlapX && overlapZ, false, `${a.id} overlaps ${b.id}`);
    }
  }

  assert.throws(() => generateCityLayout({ ...cityConfig, seed: Number.NaN }), /seed/i);
  process.stdout.write(`City layout valid: ${cityLayout.buildings.length} buildings, ${cityLayout.roads.length} roads, seed ${cityLayout.seed}.\n`);
} finally {
  rmSync(outputRoot, { recursive: true, force: true });
}
