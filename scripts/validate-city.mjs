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
  const program = ts.createProgram([
    join(sourceRoot, "generateCityLayout.ts"),
    join(sourceRoot, "generateSkyline.ts"),
  ], {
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
  const { skylinePlan, generateSkylinePlan } = require(join(outputRoot, "generateSkyline.js"));
  const { cityConfig } = require(join(outputRoot, "cityConfig.js"));
  const { landmarkIds } = require(join(outputRoot, "buildingRegistry.js"));

  assert.deepEqual(generateCityLayout(cityConfig), cityLayout, "same seed must reproduce the layout");
  const expectedCount = landmarkIds.length + cityConfig.districts.reduce((total, district) => total + district.proceduralBuildingCount, 0);
  assert.equal(cityLayout.buildings.length, expectedCount, "registry landmarks and configured background buildings expected");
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
  assert.deepEqual(generateSkylinePlan(cityLayout, cityConfig.seed), skylinePlan, "same seed must reproduce facade detail");
  assert.notDeepEqual(
    generateSkylinePlan(cityLayout, cityConfig.seed + 1).batches,
    skylinePlan.batches,
    "changing the detail seed must change facades",
  );
  assert.equal(skylinePlan.profiles.length, cityLayout.buildings.length);
  assert.equal(new Set(skylinePlan.profiles.map((profile) => profile.silhouette)).size, 4);
  const windows = Object.entries(skylinePlan.batches)
    .filter(([name]) => name.startsWith("window-"))
    .reduce((total, [, instances]) => total + instances.length, 0);
  assert.ok(windows > 1000 && windows < 10000, `unexpected window instance count: ${windows}`);
  const activeBatches = Object.values(skylinePlan.batches).filter((instances) => instances.length > 0);
  const instanceCount = activeBatches.reduce((total, instances) => total + instances.length, 0);
  assert.ok(activeBatches.length <= 10, `too many skyline batches: ${activeBatches.length}`);
  assert.ok(instanceCount < 5000, `too many skyline instances: ${instanceCount}`);
  for (const [name, instances] of Object.entries(skylinePlan.batches)) {
    for (const instance of instances) {
      assert.ok(Object.values(instance.position).every(Number.isFinite), `invalid ${name} position`);
      assert.ok(Object.values(instance.scale).every((value) => Number.isFinite(value) && value > 0), `invalid ${name} scale`);
    }
  }
  process.stdout.write(`City valid: ${cityLayout.buildings.length} buildings, ${windows} lit windows, ${instanceCount} instances in ${activeBatches.length} batches, seed ${cityLayout.seed}.\n`);
} finally {
  rmSync(outputRoot, { recursive: true, force: true });
}
