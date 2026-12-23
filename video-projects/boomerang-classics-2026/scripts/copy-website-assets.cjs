"use strict";

const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const siteRoot = path.resolve(root, "..", "..");
const outputs = [
  {
    source: path.join(root, "out", "boomerang-classics-2026.mp4"),
    destination: path.join(siteRoot, "assets", "videos", "boomerang-classics-2026.mp4")
  },
  {
    source: path.join(root, "out", "boomerang-classics-2026-thumbnail.png"),
    destination: path.join(siteRoot, "assets", "boomerang-classics-2026-thumbnail.png")
  },
  {
    source: path.join(root, "out", "boomerang-classics-2026.vtt"),
    destination: path.join(siteRoot, "assets", "videos", "boomerang-classics-2026.vtt")
  }
];

for (const item of outputs) {
  if (!fs.existsSync(item.source)) {
    throw new Error(`Required output is missing: ${item.source}. Render the video and thumbnail first.`);
  }
  fs.mkdirSync(path.dirname(item.destination), {recursive: true});
  fs.copyFileSync(item.source, item.destination);
  console.log(`Published ${path.relative(siteRoot, item.destination)}`);
}
