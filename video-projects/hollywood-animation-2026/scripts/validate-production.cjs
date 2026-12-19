"use strict";

const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const config = JSON.parse(fs.readFileSync(path.join(root, "production.json"), "utf8"));
const manifest = JSON.parse(fs.readFileSync(path.join(root, "asset-manifest.json"), "utf8"));
const fail = (message) => {
  console.error(`Production config error: ${message}`);
  process.exitCode = 1;
};

if (config.schemaVersion !== 1) fail("schemaVersion must be 1.");
if (!config.title || !config.subtitle || !config.signature) fail("title, subtitle, and signature are required.");
if (!Array.isArray(config.sections) || config.sections.length === 0) fail("sections must be a non-empty array.");
if (typeof config.narration !== "string" || path.isAbsolute(config.narration)) {
  fail("narration must be a path relative to the project.");
}
if (!(Number.isFinite(config.introSeconds) && config.introSeconds >= 0)) fail("introSeconds must be non-negative.");
if (!(Number.isFinite(config.outroSeconds) && config.outroSeconds >= 0)) fail("outroSeconds must be non-negative.");
if (!(Number.isFinite(config.scoreVolume) && config.scoreVolume >= 0 && config.scoreVolume <= 1)) {
  fail("scoreVolume must be between 0 and 1.");
}

const readyPaths = new Set(
  (manifest.assets || [])
    .filter((asset) => asset.status === "ready")
    .map((asset) => asset.path.replace(/[\\/]/g, "/")),
);

for (const [index, section] of (config.sections || []).entries()) {
  if (!section.title || !section.eyebrow || !Array.isArray(section.script) || section.script.length === 0) {
    fail(`section ${index + 1} needs a title, eyebrow, and non-empty script.`);
  }
  if (!Array.isArray(section.visualLabels) || section.visualLabels.length !== 3 ||
      !section.visualLabels.every((label) => typeof label === "string" && label.trim())) {
    fail(`section ${index + 1} needs three non-empty visualLabels.`);
  }
  if (!section.script.every((line) => typeof line === "string" && line.trim())) {
    fail(`section ${index + 1} contains an empty or non-string script line.`);
  }
  if (section.image) {
    const imagePath = section.image.replace(/[\\/]/g, "/");
    if (!readyPaths.has(imagePath)) {
      fail(`section ${index + 1} image must be a ready, attributed asset in asset-manifest.json: ${imagePath}`);
    }
    if (typeof section.imageCredit !== "string" || !section.imageCredit.trim()) {
      fail(`section ${index + 1} image needs an on-screen imageCredit.`);
    }
  }
  if (typeof section.visualSearch !== "string" || !section.visualSearch.trim()) {
    fail(`section ${index + 1} needs a visualSearch query for licensed asset discovery.`);
  }
}

if (process.exitCode) process.exit(1);
console.log(`Production config passed: ${config.sections.length} chapters, licensed local assets only.`);
