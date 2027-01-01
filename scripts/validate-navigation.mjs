import assert from "node:assert/strict";
import fs from "node:fs";
import Module from "node:module";
import path from "node:path";
import ts from "typescript";

function loadTypeScript(relativePath) {
  const sourcePath = path.resolve(relativePath);
  const source = fs.readFileSync(sourcePath, "utf8");
  const output = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const loaded = new Module(sourcePath);
  loaded.filename = sourcePath;
  loaded.paths = Module._nodeModulePaths(path.dirname(sourcePath));
  loaded._compile(output, sourcePath);
  return loaded.exports;
}

const { initialNavigationState, transitionNavigation, navigationVisibility } = loadTypeScript("src/state/navigationMachine.ts");
const { buildingRegistry, landmarkIds } = loadTypeScript("src/config/city/buildingRegistry.ts");
const { landmarkPortfolioContent } = loadTypeScript("src/data/portfolio.ts");
const focus = (state, id, revision) => transitionNavigation(state, { type: "FOCUS_BUILDING", landmarkId: id, revision });
const arrive = (state, revision) => transitionNavigation(state, { type: "CAMERA_ARRIVED", revision });
const back = (state, revision) => transitionNavigation(state, { type: "RETURN_TO_OVERVIEW", revision });
const returned = (state, revision) => transitionNavigation(state, { type: "CAMERA_RETURNED", revision });

let state = initialNavigationState;
assert.equal(state.phase, "booting");
assert.equal(focus(state, "central-hq", 1), state, "cannot focus before scene readiness");
state = transitionNavigation(state, { type: "SCENE_READY" });
assert.equal(state.phase, "overview");

let revision = 1;
for (const id of landmarkIds) {
  state = focus(state, id, revision);
  assert.equal(state.phase, "flying-to-building", `${id}: starts camera flight`);
  assert.equal(state.selectedLandmarkId, id, `${id}: stores selected landmark`);
  assert.equal(navigationVisibility(state.phase).portfolioPanelVisible, false, `${id}: panel stays closed during flight`);
  state = arrive(state, revision);
  assert.equal(state.phase, "building-focused", `${id}: camera arrival opens focus state`);
  assert.equal(navigationVisibility(state.phase).portfolioPanelVisible, true, `${id}: focused state opens its portfolio panel`);

  const content = landmarkPortfolioContent[id];
  assert.ok(content, `${id}: portfolio data exists`);
  assert.equal(content.title, buildingRegistry[id].displayName, `${id}: panel title matches registry`);
  assert.equal(content.isPlaceholder, true, `${id}: unsupplied information is labeled placeholder`);
  assert.ok(content.projects.length > 0, `${id}: project cards are available`);
  assert.ok(content.timeline.length > 0, `${id}: timeline entries are available`);
  assert.ok(content.resumeDownload, `${id}: resume slot is available`);
  for (const project of content.projects) {
    assert.ok(project.image && project.technologies && project.externalLinks, `${id}: project supports image, tags, and links`);
  }

  revision += 1;
  state = back(state, revision);
  assert.equal(state.phase, "returning-to-overview", `${id}: back starts return`);
  assert.equal(navigationVisibility(state.phase).portfolioPanelVisible, false, `${id}: panel closes during return`);
  state = returned(state, revision);
  assert.equal(state.phase, "overview", `${id}: return completes`);
  assert.equal(state.selectedLandmarkId, null, `${id}: selection clears on return`);
  revision += 1;
}

state = focus(state, "engineering-tower", revision);
state = focus(state, "ai-research-lab", revision + 1);
assert.equal(state.selectedLandmarkId, "ai-research-lab", "latest rapid focus wins");
assert.equal(arrive(state, revision), state, "interrupted animation completion is ignored");
state = arrive(state, revision + 1);
assert.equal(state.phase, "building-focused");
state = transitionNavigation(state, { type: "SCENE_FALLBACK", reason: "test fallback" });
assert.equal(state.phase, "fallback-mode");
assert.equal(focus(state, "central-hq", revision + 2), state, "fallback blocks camera navigation");
state = transitionNavigation(state, { type: "RETRY" });
assert.equal(state.phase, "booting");
console.log("Navigation workflow passed for all five landmarks, including panel open/close, content schema, interruption, and fallback.");
