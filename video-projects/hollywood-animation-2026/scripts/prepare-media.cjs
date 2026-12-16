#!/usr/bin/env node
"use strict";

const fs = require("node:fs");
const path = require("node:path");
const {execFileSync} = require("node:child_process");
const ffmpeg = require("ffmpeg-static");

const root = path.resolve(__dirname, "..");
const privateDir = path.join(root, "private-media");
const publicDir = path.join(root, "public");
const outDir = path.join(root, "out");
const source = path.resolve(process.argv[2] || path.join(privateDir, "narration.m4a"));
const logo = path.resolve(root, "..", "..", "assets", "trace-the-rater-logo.png");
const sampleRate = 22050;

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
  if (!mvhd) throw new Error(`Could not read the audio duration from the M4A container: ${file}`);
  const version = data[mvhd.start];
  const fields = mvhd.start + (version === 1 ? 20 : 12);
  const timescale = data.readUInt32BE(fields);
  const duration = version === 1
    ? Number(data.readBigUInt64BE(fields + 4))
    : data.readUInt32BE(fields + 4);
  if (!timescale || !duration) throw new Error(`The narration file has an invalid duration: ${file}`);
  return duration / timescale;
}

function writeWav(file, samples) {
  const dataBytes = samples.length * 2;
  const header = Buffer.alloc(44);
  header.write("RIFF", 0);
  header.writeUInt32LE(36 + dataBytes, 4);
  header.write("WAVE", 8);
  header.write("fmt ", 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(1, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(sampleRate * 2, 28);
  header.writeUInt16LE(2, 32);
  header.writeUInt16LE(16, 34);
  header.write("data", 36);
  header.writeUInt32LE(dataBytes, 40);
  const stream = fs.createWriteStream(file);
  stream.write(header);
  const batchSamples = 32768;
  for (let start = 0; start < samples.length; start += batchSamples) {
    const count = Math.min(batchSamples, samples.length - start);
    const block = Buffer.allocUnsafe(count * 2);
    for (let i = 0; i < count; i++) {
      const sample = Math.max(-1, Math.min(1, samples[start + i]));
      block.writeInt16LE(Math.round(sample * 32767), i * 2);
    }
    stream.write(block);
  }
  stream.end();
}

function makeScore(durationSeconds) {
  const samples = new Float32Array(Math.ceil(durationSeconds * sampleRate));
  const chords = [
    [130.81, 164.81, 196.0],
    [110.0, 130.81, 164.81],
    [98.0, 123.47, 146.83],
    [116.54, 146.83, 174.61],
  ];
  for (let i = 0; i < samples.length; i++) {
    const time = i / sampleRate;
    const chord = chords[Math.floor(time / 8) % chords.length];
    const shimmer = 0.5 + 0.5 * Math.sin(time * Math.PI / 3.8);
    const pad = chord.reduce((sum, frequency, index) => (
      sum + Math.sin(2 * Math.PI * frequency * time + index * 0.3) / (index + 2)
    ), 0);
    const bass = Math.sin(2 * Math.PI * (chord[0] / 2) * time) * 0.25;
    const fadeIn = Math.min(1, time / 2);
    const fadeOut = Math.min(1, (durationSeconds - time) / 5);
    samples[i] = (pad * (0.012 + shimmer * 0.002) + bass * 0.012) * fadeIn * fadeOut;
  }
  writeWav(path.join(publicDir, "score.wav"), samples);
}

if (!fs.existsSync(source)) {
  throw new Error(`Narration recording not found: ${source}. Place it at private-media/narration.m4a or pass its path.`);
}
if (!fs.existsSync(logo)) throw new Error(`Existing TTR logo not found at ${logo}.`);
if (!ffmpeg || !fs.existsSync(ffmpeg)) throw new Error("The local FFmpeg binary is unavailable; reinstall project dependencies.");

fs.mkdirSync(privateDir, {recursive: true});
fs.mkdirSync(publicDir, {recursive: true});
fs.mkdirSync(outDir, {recursive: true});
const narrationSeconds = measureDurationSeconds(source);
execFileSync(ffmpeg, [
  "-hide_banner", "-loglevel", "error", "-y", "-i", source,
  "-vn", "-c:a", "pcm_s16le", path.join(publicDir, "narration.wav"),
], {stdio: "inherit"});
fs.writeFileSync(
  path.join(publicDir, "narration-duration.json"),
  `${JSON.stringify({durationSeconds: narrationSeconds}, null, 2)}\n`,
);
fs.copyFileSync(logo, path.join(publicDir, "trace-the-rater-logo.png"));
makeScore(narrationSeconds);
console.log(`Prepared narration (${narrationSeconds.toFixed(3)}s), channel logo, and original ambient score.`);
