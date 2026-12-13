#!/usr/bin/env node
"use strict";

const fs = require("node:fs");
const path = require("node:path");

const projectDir = path.resolve(__dirname, "..");
const source = path.resolve(process.argv[2] || path.join(projectDir, "private-media", "narration.m4a"));
const destination = path.join(projectDir, "public", "narration.m4a");

if (!fs.existsSync(source)) {
  throw new Error(`Narration source not found: ${source}. Put the recording at private-media/narration.m4a or pass its path.`);
}

fs.mkdirSync(path.dirname(destination), {recursive: true});
if (!fs.existsSync(destination) || fs.statSync(destination).mtimeMs < fs.statSync(source).mtimeMs) {
  fs.copyFileSync(source, destination);
}

console.log(`Prepared narration from ${source}`);
