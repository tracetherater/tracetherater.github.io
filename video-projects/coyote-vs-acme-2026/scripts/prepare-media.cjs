#!/usr/bin/env node
"use strict";

const fs = require("node:fs");
const path = require("node:path");
const {spawnSync} = require("node:child_process");

const projectDir = path.resolve(__dirname, "..");
const source = path.resolve(process.argv[2] || path.join(projectDir, "private-media", "body.mp4"));
const publicDir = path.join(projectDir, "public");
const proxyVideo = path.join(publicDir, "presenter.mp4");
const voiceTrack = path.join(publicDir, "narration.mp4");

if (!fs.existsSync(source)) {
  throw new Error(`Presenter source not found: ${source}. Put the recording at private-media/body.mp4 or pass its path.`);
}

if (process.platform !== "win32") {
  throw new Error("This project currently uses Remotion's Windows media binaries.");
}

const ffmpeg = path.join(require("@remotion/compositor-win32-x64-msvc").dir, "ffmpeg.exe");
const sourceTime = fs.statSync(source).mtimeMs;

function isCurrent(file) {
  return fs.existsSync(file) && fs.statSync(file).mtimeMs >= sourceTime;
}

function run(args) {
  const result = spawnSync(ffmpeg, ["-hide_banner", "-loglevel", "warning", "-y", ...args], {stdio: "inherit"});
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`FFmpeg failed with exit code ${result.status}.`);
}

fs.mkdirSync(publicDir, {recursive: true});

if (!isCurrent(proxyVideo)) {
  run(["-i", source, "-map", "0:v:0", "-vf", "scale=720:1280", "-an", "-c:v", "libx264", "-preset", "ultrafast", "-crf", "22", "-pix_fmt", "yuv420p", "-movflags", "+faststart", proxyVideo]);
}

if (!isCurrent(voiceTrack)) {
  run(["-i", source, "-map", "0:a:0", "-vn", "-c:a", "aac", "-b:a", "160k", "-movflags", "+faststart", voiceTrack]);
}

console.log(`Prepared presenter footage and narration from ${source}`);
