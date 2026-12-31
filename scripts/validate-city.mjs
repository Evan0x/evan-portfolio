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
    join(sourceRoot, "generateStreetPlan.ts"),
    join(sourceRoot, "cameraPath.ts"),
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
  const { streetPlan, generateStreetPlan } = require(join(outputRoot, "generateStreetPlan.js"));
  const { createSafeCameraWaypoints, isCameraPositionClear } = require(join(outputRoot, "cameraPath.js"));
  const { cityConfig } = require(join(outputRoot, "cityConfig.js"));
  const { buildingRegistry, landmarkIds } = require(join(outputRoot, "buildingRegistry.js"));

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
  assert.deepEqual(generateStreetPlan(cityLayout.roads), streetPlan, "street infrastructure must be deterministic");
  assert.equal(streetPlan.intersections.length, 4, "two north-south and two east-west roads should form four intersections");
  assert.ok(streetPlan.batches.asphalt.length >= 12, "roads should split into non-overlapping segments around intersections");
  assert.ok(streetPlan.batches.sidewalk.length >= 16, "each road should have sidewalk sections on both sides");
  assert.ok(streetPlan.batches["streetlight-pole"].length >= 24, "streetlight poles should be instanced along the corridors");
  assert.equal(streetPlan.batches["signal-red"].length, 16, "each intersection corner should have a traffic signal");
  for (let first = 0; first < streetPlan.batches.asphalt.length; first += 1) {
    for (let second = first + 1; second < streetPlan.batches.asphalt.length; second += 1) {
      const a = streetPlan.batches.asphalt[first];
      const b = streetPlan.batches.asphalt[second];
      const overlapX = Math.abs(a.position.x - b.position.x) < (a.scale.x + b.scale.x) / 2 - 0.001;
      const overlapZ = Math.abs(a.position.z - b.position.z) < (a.scale.z + b.scale.z) / 2 - 0.001;
      assert.equal(overlapX && overlapZ, false, "asphalt segments must not overlap visibly");
    }
  }
  for (const [name, instances] of Object.entries(streetPlan.batches)) {
    for (const instance of instances) {
      assert.ok(Object.values(instance.position).every(Number.isFinite), `invalid ${name} position`);
      assert.ok(Object.values(instance.scale).every((value) => Number.isFinite(value) && value > 0), `invalid ${name} scale`);
    }
  }

  for (let first = 0; first < cityLayout.buildings.length; first += 1) {
    for (let second = first + 1; second < cityLayout.buildings.length; second += 1) {
      const a = cityLayout.buildings[first];
      const b = cityLayout.buildings[second];
      const overlapX = Math.abs(a.position.x - b.position.x) < (a.dimensions.width + b.dimensions.width) / 2;
      const overlapZ = Math.abs(a.position.z - b.position.z) < (a.dimensions.depth + b.dimensions.depth) / 2;
      assert.equal(overlapX && overlapZ, false, `${a.id} overlaps ${b.id}`);
    }
  }
  for (const road of cityLayout.roads) {
    const reservedWidth = road.width + road.sidewalkWidth * 2;
    for (const building of cityLayout.buildings) {
      const roadWidth = road.axis === "x" ? road.length : reservedWidth;
      const roadDepth = road.axis === "z" ? road.length : reservedWidth;
      const overlapX = Math.abs(building.position.x - road.position.x) < (building.dimensions.width + roadWidth) / 2 + 0.25;
      const overlapZ = Math.abs(building.position.z - road.position.z) < (building.dimensions.depth + roadDepth) / 2 + 0.25;
      assert.equal(overlapX && overlapZ, false, `${building.id} overlaps the road/sidewalk right-of-way ${road.id}`);
    }
  }

  assert.throws(() => generateCityLayout({ ...cityConfig, seed: Number.NaN }), /seed/i);
  assert.deepEqual(generateSkylinePlan(cityLayout, cityConfig.seed), skylinePlan, "same seed must reproduce facade detail");
  assert.notDeepEqual(
    generateSkylinePlan(cityLayout, cityConfig.seed + 1).batches,
    skylinePlan.batches,
    "changing the detail seed must change facades",
  );
  const backgroundBuildings = cityLayout.buildings.filter((building) => building.kind === "procedural");
  assert.equal(skylinePlan.profiles.length, backgroundBuildings.length);
  assert.ok(skylinePlan.profiles.every((profile) => !landmarkIds.includes(profile.buildingId)), "landmarks must be excluded from background batches");
  assert.equal(new Set(Object.values(buildingRegistry).map((landmark) => landmark.architecture)).size, landmarkIds.length, "landmark architecture must be unique");
  for (const id of landmarkIds) {
    const landmark = buildingRegistry[id];
    const bounds = landmark.futureInteraction.bounds;
    assert.equal(landmark.futureInteraction.enabled, false, `${id} interaction must remain disabled`);
    assert.ok(bounds.dimensions.width >= landmark.dimensions.width, `${id} interaction bounds are too narrow`);
    assert.ok(bounds.dimensions.depth >= landmark.dimensions.depth, `${id} interaction bounds are too shallow`);
    assert.ok(bounds.dimensions.height >= landmark.dimensions.height, `${id} interaction bounds are too short`);
    for (const [axis, sizeAxis] of [["x", "width"], ["z", "depth"]]) {
      const footprintMin = landmark.position[axis] - landmark.dimensions[sizeAxis] / 2;
      const footprintMax = landmark.position[axis] + landmark.dimensions[sizeAxis] / 2;
      assert.ok(footprintMin >= bounds.center[axis] - bounds.dimensions[sizeAxis] / 2, `${id} interaction bounds miss footprint minimum`);
      assert.ok(footprintMax <= bounds.center[axis] + bounds.dimensions[sizeAxis] / 2, `${id} interaction bounds miss footprint maximum`);
    }
    assert.ok(landmark.position.y >= bounds.center.y - bounds.dimensions.height / 2, `${id} interaction bounds start above the building base`);
    assert.ok(landmark.position.y + landmark.dimensions.height <= bounds.center.y + bounds.dimensions.height / 2, `${id} interaction bounds miss the building crown`);
    assert.ok(landmark.cameraDestination.position && landmark.cameraDestination.target, `${id} camera destination is required`);
    assert.ok(isCameraPositionClear(landmark.cameraDestination.position, cityLayout.buildings), `${id} camera destination must clear all building volumes`);
    const route = createSafeCameraWaypoints(
      [cityConfig.camera.overview.position.x, cityConfig.camera.overview.position.y, cityConfig.camera.overview.position.z],
      [landmark.cameraDestination.position.x, landmark.cameraDestination.position.y, landmark.cameraDestination.position.z],
      cityLayout.buildings,
    );
    assert.ok(route[0][1] > landmark.dimensions.height, `${id} transit route must rise above building roofs`);
    assert.deepEqual(route[2], [landmark.cameraDestination.position.x, landmark.cameraDestination.position.y, landmark.cameraDestination.position.z]);
    assert.ok(landmark.modelAsset === undefined || landmark.modelAsset.kind === "model", `${id} model replacement must reference a model asset`);
    for (const axis of ["x", "y", "z"]) {
      const target = landmark.cameraDestination.target[axis];
      const center = bounds.center[axis];
      const extent = bounds.dimensions[axis === "x" ? "width" : axis === "y" ? "height" : "depth"] / 2;
      assert.ok(target >= center - extent && target <= center + extent, `${id} camera target must fall inside its future interaction bounds`);
    }
  }
  for (const overview of [cityConfig.camera.overview, cityConfig.camera.compact]) {
    assert.ok(isCameraPositionClear(overview.position, cityLayout.buildings), "overview cameras must clear all buildings");
    for (const id of landmarkIds) {
      const destination = buildingRegistry[id].cameraDestination.position;
      createSafeCameraWaypoints(
        [overview.position.x, overview.position.y, overview.position.z],
        [destination.x, destination.y, destination.z],
        cityLayout.buildings,
      );
      createSafeCameraWaypoints(
        [destination.x, destination.y, destination.z],
        [overview.position.x, overview.position.y, overview.position.z],
        cityLayout.buildings,
      );
    }
    // OrbitControls stays on a sphere outside the building districts.
    for (let azimuthStep = 0; azimuthStep < 24; azimuthStep += 1) {
      for (const polar of [0.9, 1.04, 1.18]) {
        const azimuth = azimuthStep / 24 * Math.PI * 2;
        const radius = 48;
        const orbitPosition = {
          x: radius * Math.sin(polar) * Math.sin(azimuth),
          y: radius * Math.cos(polar),
          z: radius * Math.sin(polar) * Math.cos(azimuth),
        };
        assert.ok(isCameraPositionClear(orbitPosition, cityLayout.buildings), "limited overview orbit must remain outside building volumes");
      }
    }
  }
  const windows = Object.entries(skylinePlan.batches)
    .filter(([name]) => name.startsWith("window-"))
    .reduce((total, [, instances]) => total + instances.length, 0);
  assert.ok(windows > 300 && windows < 10000, `unexpected background window instance count: ${windows}`);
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
  const landmarkWindowGrids = [[6, 9], [6, 9], [6, 9], [6, 9], [4, 20], [6, 10], [6, 10], [4, 10], [3, 8], [2, 5]];
  const landmarkWindows = landmarkWindowGrids.reduce((total, [columns, rows]) => {
    let lit = 0;
    for (let row = 0; row < rows; row += 1) {
      for (let column = 0; column < columns; column += 1) {
        if ((row * 7 + column * 3) % 5 !== 0) lit += 1;
      }
    }
    return total + lit;
  }, 0);
  const streetInstanceCount = Object.values(streetPlan.batches).reduce((total, instances) => total + instances.length, 0);
  process.stdout.write(`City valid: ${cityLayout.buildings.length} buildings, ${windows} background and ${landmarkWindows} landmark windows, ${instanceCount} skyline instances in ${activeBatches.length} batches, ${streetInstanceCount} street instances at ${streetPlan.intersections.length} intersections, seed ${cityLayout.seed}.\n`);
} finally {
  rmSync(outputRoot, { recursive: true, force: true });
}
