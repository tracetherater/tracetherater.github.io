"use strict";

const fs = require("node:fs");
const path = require("node:path");
const {execFileSync} = require("node:child_process");
const ffmpeg = require("ffmpeg-static");
const {buildCaptions, toVtt} = require("./timeline.cjs");
const production = require("../production.json");

const root = path.resolve(__dirname, "..");
const publicDir = path.join(root, "public");
const outDir = path.join(root, "out");
const source = path.join(root, production.narration);
const logo = path.resolve(root, "..", "..", "assets", "trace-logo-horizontal.png");

function findAtom(data, start, end, requestedType) {
  for (let cursor = start; cursor + 8 <= end;) {
    let size = data.readUInt32BE(cursor);
    const type = data.toString("ascii", cursor + 4, cursor + 8);
    let headerSize = 8;
    if (size === 1) {
      size = Number(data.readBigUInt64BE(cursor + 8));
      headerSize = 16;
    } else if (size === 0) {
      size = end - cursor;
    }
    if (size < headerSize || cursor + size > end) break;
    if (type === requestedType) return {start: cursor + headerSize, end: cursor + size};
    cursor += size;
  }
  return null;
}

function measureDurationSeconds(file) {
  const data = fs.readFileSync(file);
  const moov = findAtom(data, 0, data.length, "moov");
  const mvhd = moov && findAtom(data, moov.start, moov.end, "mvhd");
  if (!mvhd) throw new Error(`Could not read the M4A duration: ${file}`);
  const version = data[mvhd.start];
  const fields = mvhd.start + (version === 1 ? 20 : 12);
  const timescale = data.readUInt32BE(fields);
  const duration = version === 1
    ? Number(data.readBigUInt64BE(fields + 4))
    : data.readUInt32BE(fields + 4);
  if (!timescale || !duration) throw new Error(`The narration has an invalid duration: ${file}`);
  return duration / timescale;
}

if (!fs.existsSync(source)) {
  throw new Error(`Narration recording is missing. Add the supplied recording at ${source}`);
}
if (!fs.existsSync(logo)) {
  throw new Error(`Trace The Rater logo is missing: ${logo}`);
}

fs.mkdirSync(publicDir, {recursive: true});
fs.mkdirSync(outDir, {recursive: true});

const durationSeconds = measureDurationSeconds(source);
const captions = buildCaptions(production.sections, durationSeconds);
execFileSync(
  ffmpeg,
  ["-hide_banner", "-loglevel", "error", "-nostats", "-y", "-i", source, "-vn", "-ac", "2", "-ar", "48000", "-c:a", "pcm_s16le", path.join(publicDir, "narration.wav")],
  {stdio: "inherit"},
);
fs.copyFileSync(logo, path.join(publicDir, "trace-logo-horizontal.png"));
fs.writeFileSync(
  path.join(publicDir, "narration-duration.json"),
  `${JSON.stringify({durationSeconds}, null, 2)}\n`,
);
fs.writeFileSync(path.join(publicDir, "captions.json"), `${JSON.stringify(captions, null, 2)}\n`);
fs.writeFileSync(path.join(outDir, "boomerang-classics-2026.vtt"), toVtt(captions));

console.log(`Prepared narration: ${durationSeconds.toFixed(3)} seconds`);
console.log(`Prepared ${captions.length} estimated caption cues.`);
