#!/usr/bin/env node
"use strict";

const fs = require("node:fs");
const path = require("node:path");
const {spawnSync} = require("node:child_process");

const projectDir = path.resolve(__dirname, "..");
const repoDir = path.resolve(projectDir, "..", "..");
const source = path.join(projectDir, "out", "weigel-broadcasting.mp4");
const temporary = path.join(projectDir, "out", "weigel-broadcasting-web.mp4");
const destination = path.join(repoDir, "assets", "videos", "weigel-cartoon-channel-expansion-web.mp4");
const maximumSize = 100 * 1024 * 1024;

if (!fs.existsSync(source)) {
  throw new Error(`Rendered video not found: ${source}. Run npm run render first.`);
}

const result = spawnSync(
  "ffmpeg",
  [
    "-y",
    "-i",
    source,
    "-c:v",
    "libx264",
    "-preset",
    "slow",
    "-crf",
    "22",
    "-pix_fmt",
    "yuv420p",
    "-c:a",
    "aac",
    "-b:a",
    "192k",
    "-movflags",
    "+faststart",
    temporary,
  ],
  {stdio: "inherit"},
);

if (result.error) {
  throw result.error;
}
if (result.status !== 0) {
  throw new Error(`ffmpeg exited with status ${result.status}.`);
}

const {size} = fs.statSync(temporary);
if (size >= maximumSize) {
  throw new Error(`Web video is ${size} bytes; it must be smaller than ${maximumSize} bytes.`);
}

fs.renameSync(temporary, destination);
console.log(`Prepared web video: ${destination} (${size} bytes)`);
