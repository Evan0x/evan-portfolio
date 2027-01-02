import assert from "node:assert/strict";
import fs from "node:fs";
import Module from "node:module";
import path from "node:path";
import ts from "typescript";

const file = path.resolve("src/data/portfolio.ts");
const code = fs.readFileSync(file, "utf8");
const js = ts.transpileModule(code, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
const loaded = new Module(file);
loaded.filename = file;
loaded.paths = Module._nodeModulePaths(path.dirname(file));
loaded._compile(js, file);
const { landmarkPortfolioContent, portfolioLandmarkIds } = loaded.exports;
const panelSource = fs.readFileSync(path.resolve("src/ui/PortfolioPanel.tsx"), "utf8");
const gitignore = fs.readFileSync(path.resolve(".gitignore"), "utf8");
assert.ok(!panelSource.includes("portfolio-review-draft"), "review-only claims are not imported by the client panel");
assert.match(gitignore, /^\/reference\//m, "private reference directory is ignored");

const expected = {
  "central-hq": ["professional-introduction", "education", "technical-interests", "engineering-philosophy", "career-direction", "personal-background"],
  "engineering-tower": ["software-projects", "programming-languages", "technical-skills-stack"],
  "ai-research-lab": ["memflow", "ai-infrastructure", "machine-learning", "rag-semantic-search", "research-publications"],
  "innovation-hub": ["internships-work-experience", "hackathons", "awards", "entrepreneurial-projects", "activities"],
  "network-tower": ["professional-profiles", "professional-contact", "resume-download"],
};
assert.deepEqual([...portfolioLandmarkIds].sort(), Object.keys(expected).sort(), "all five stable landmarks have content");

for (const [id, sectionIds] of Object.entries(expected)) {
  const content = landmarkPortfolioContent[id];
  assert.equal(content.landmarkId, id);
  assert.ok(content.title && content.eyebrow);
  assert.deepEqual(content.sections.map((section) => section.id), sectionIds);
  for (const section of content.sections) {
    assert.ok(section.title && section.items.length > 0, `${id}/${section.id}: populated section`);
    for (const item of section.items) {
      assert.ok(item.id && item.title && item.kind && item.source && item.reviewStatus, `${id}/${item.id}: typed content metadata`);
      assert.ok(["resume", "supplemental", "owner", "not-supplied"].includes(item.source));
      assert.ok(["resume-source", "owner-supplied", "owner-review", "missing"].includes(item.reviewStatus));
      if (item.source === "supplemental") assert.equal(item.reviewStatus, "owner-review", `${item.id}: supplemental claim flagged`);
      for (const link of item.links ?? []) {
        assert.ok(link.label && typeof link.external === "boolean");
        if (link.href) assert.match(link.href, /^(https?:\/\/|mailto:)/, `${item.id}: explicit link target`);
      }
    }
  }
}

const central = landmarkPortfolioContent["central-hq"];
assert.equal(central.layout, "personnel-dossier");
assert.deepEqual(central.dossier, {
  subjectName: "Evan Yibole",
  professionalIdentity: "Software Engineer and Aspiring AI Infrastructure Engineer",
});
const centralSections = Object.fromEntries(central.sections.map((section) => [section.id, section]));
const educationTitles = centralSections.education.items.map((item) => item.title);
assert.ok(educationTitles.includes("George Mason University"));
assert.ok(educationTitles.includes("Augustana College"));
const augustana = centralSections.education.items.find((item) => item.id === "augustana-college");
assert.equal(augustana.reviewStatus, "owner-supplied");
assert.match(augustana.summary, /not supplied/i, "Augustana degree/date details stay unspecified");
assert.deepEqual(centralSections["technical-interests"].items[0].tags, [
  "Software engineering", "Artificial intelligence", "Machine learning systems",
  "Distributed systems", "LLM inference infrastructure", "Memory optimization",
]);
assert.equal(centralSections["engineering-philosophy"].items[0].reviewStatus, "missing");
assert.equal(centralSections["personal-background"].items[0].reviewStatus, "missing");

const serialized = JSON.stringify(landmarkPortfolioContent);
assert.ok(!serialized.includes("+1 (202) 439-7565"), "private phone number is excluded");
assert.ok(!serialized.includes("Fairfax, VA"), "location is excluded from portfolio data");
assert.ok(!serialized.includes("/resume/"), "private resume is not linked as a public asset");
assert.ok(!serialized.includes("+1 (202)"), "phone-number variants are excluded");
const network = landmarkPortfolioContent["network-tower"];
const resumeItem = network.sections.find((section) => section.id === "resume-download").items[0];
assert.equal(resumeItem.reviewStatus, "missing", "public resume stays disabled until supplied and approved");
console.log("Portfolio data validation passed (five buildings, Central HQ dossier fields, source/review flags, links, and privacy checks).");
