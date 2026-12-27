#!/usr/bin/env node
"use strict";

// Copies the creator's supplied presenter recording into public/ and makes a
// smaller H.264/AAC working copy for faster Remotion rendering. The source
// recording stays in private-media/ (ignored by Git).

const fs = require("node:fs");
const path = require("node:path");
const {spawnSync} = require("node:child_process");

const projectDir = path.resolve(__dirname, "..");
const source = path.resolve(
  process.argv[2] || path.join(projectDir, "private-media", "presenter-source.mp4"),
);
const destination = path.join(projectDir, "public", "presenter.mp4");
const AUDIO_SECONDS = 177.64;

if (!fs.existsSync(source)) {
  throw new Error(
    `Presenter recording not found: ${source}. Put the supplied MeTV Toons recording at private-media/presenter-source.mp4 or pass its path as the first argument.`,
  );
}

fs.mkdirSync(path.dirname(destination), {recursive: true});

const isFresh =
  fs.existsSync(destination) &&
  fs.statSync(destination).mtimeMs >= fs.statSync(source).mtimeMs &&
  fs.statSync(destination).size > 500000;

if (!isFresh) {
  if (fs.existsSync(destination)) {
    fs.rmSync(destination, {force: true});
  }
  const ffmpeg = spawnSync(
    "ffmpeg",
    [
      "-y",
      "-v",
      "error",
      "-i",
      source,
      "-vf",
      "scale=810:1440:flags=lanczos",
      "-c:v",
      "libx264",
      "-preset",
      "veryfast",
      "-crf",
      "20",
      "-pix_fmt",
      "yuv420p",
      "-c:a",
      "aac",
      "-b:a",
      "160k",
      "-movflags",
      "+faststart",
      destination,
    ],
    {stdio: "inherit"},
  );
  if (ffmpeg.status !== 0 || !fs.existsSync(destination)) {
    if (fs.existsSync(destination)) {
      fs.rmSync(destination, {force: true});
    }
    console.warn("FFmpeg working copy failed. Copying the original recording instead.");
    fs.copyFileSync(source, destination);
  }
}

console.log(
  `Prepared presenter media at public/presenter.mp4 (${(fs.statSync(destination).size / 1024 / 1024).toFixed(1)} MB). Narration runs ${AUDIO_SECONDS}s.`,
);
