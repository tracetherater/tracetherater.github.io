#!/usr/bin/env node
"use strict";

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const {spawnSync} = require("node:child_process");

const root = path.resolve(__dirname, "..");
const production = JSON.parse(fs.readFileSync(path.join(root, "production.json"), "utf8"));
const source = path.resolve(root, production.narration);
const publicDir = path.join(root, "public");
const outDir = path.join(root, "out");
const sampleRate = 22050;

const ffmpeg = require("ffmpeg-static");

function findAtom(data, start, end, atomType) {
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
    if (type === atomType) return {start: cursor + headerSize, end: cursor + size};
    cursor += size;
  }
  return null;
}

function readDurationSeconds(file) {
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

function writeWav(file, samples) {
  const dataBytes = samples.length * 2;
  const wav = Buffer.alloc(44 + dataBytes);
  wav.write("RIFF", 0);
  wav.writeUInt32LE(36 + dataBytes, 4);
  wav.write("WAVE", 8);
  wav.write("fmt ", 12);
  wav.writeUInt32LE(16, 16);
  wav.writeUInt16LE(1, 20);
  wav.writeUInt16LE(1, 22);
  wav.writeUInt32LE(sampleRate, 24);
  wav.writeUInt32LE(sampleRate * 2, 28);
  wav.writeUInt16LE(2, 32);
  wav.writeUInt16LE(16, 34);
  wav.write("data", 36);
  wav.writeUInt32LE(dataBytes, 40);
  for (let index = 0; index < samples.length; index++) {
    const sample = Math.max(-1, Math.min(1, samples[index]));
    wav.writeInt16LE(Math.round(sample * 32767), 44 + index * 2);
  }
  fs.writeFileSync(file, wav);
}

function makeScore(durationSeconds) {
  const samples = new Float32Array(Math.ceil(durationSeconds * sampleRate));
  const chords = [
    [130.81, 164.81, 196.0],
    [110.0, 130.81, 164.81],
    [98.0, 123.47, 146.83],
    [116.54, 146.83, 174.61],
  ];

  for (let index = 0; index < samples.length; index++) {
    const time = index / sampleRate;
    const chord = chords[Math.floor(time / 7) % chords.length];
    const shimmer = 0.5 + 0.5 * Math.sin(time * Math.PI / 3.8);
    const pad = chord.reduce((sum, frequency, note) => (
      sum + Math.sin(2 * Math.PI * frequency * time + note * 0.3) / (note + 2)
    ), 0);
    const bass = Math.sin(2 * Math.PI * (chord[0] / 2) * time) * 0.25;
    const pulse = 0.9 + 0.1 * Math.sin(2 * Math.PI * time / 1.5);
    const fadeIn = Math.min(1, time / 1.5);
    const fadeOut = Math.min(1, (durationSeconds - time) / 3);
    samples[index] = (pad * (0.025 + shimmer * 0.004) + bass * 0.012) * pulse * fadeIn * fadeOut;
  }
  writeWav(path.join(publicDir, "score.wav"), samples);
}

function addBell(samples, start, frequency, length, amplitude) {
  const from = Math.max(0, Math.floor(start * sampleRate));
  const end = Math.min(samples.length, Math.ceil((start + length) * sampleRate));
  for (let index = from; index < end; index++) {
    const time = (index - from) / sampleRate;
    const envelope = Math.min(1, time * 35) * Math.exp(-time * 4);
    samples[index] += (
      Math.sin(2 * Math.PI * frequency * time) +
      0.28 * Math.sin(2 * Math.PI * frequency * 2.4 * time)
    ) * amplitude * envelope;
  }
}

function makeSoundEffects(durationSeconds, sectionStarts) {
  const samples = new Float32Array(Math.ceil(durationSeconds * sampleRate));
  addBell(samples, 0.5, 659.25, 0.8, 0.075);
  addBell(samples, 0.68, 880, 0.7, 0.065);
  addBell(samples, 0.86, 1108.73, 0.55, 0.05);

  sectionStarts.forEach((start, index) => {
    if (index > 0) addBell(samples, start, 587.33 + (index % 3) * 110, 0.42, 0.03);
  });
  addBell(samples, Math.max(0, durationSeconds - 1.4), 880, 0.85, 0.065);
  addBell(samples, Math.max(0, durationSeconds - 1.1), 1108.73, 0.75, 0.05);
  writeWav(path.join(publicDir, "sound-effects.wav"), samples);
}

function sectionWords(section) {
  return section.script.join(" ").trim().split(/\s+/).filter(Boolean);
}

function makeCaptions(durationSeconds, words) {
  const captions = [];
  let batch = [];
  for (let index = 0; index < words.length; index++) {
    const startMs = Math.floor((index / words.length) * durationSeconds * 1000);
    const endMs = Math.max(
      startMs + 1,
      Math.floor(((index + 1) / words.length) * durationSeconds * 1000),
    );
    batch.push({text: words[index], startMs, endMs});
    const endsSentence = /[.!?]["')\]]?$/.test(words[index]);
    if (batch.length >= 7 || endsSentence) {
      captions.push({text: batch.map((word) => word.text).join(" "), startMs: batch[0].startMs, endMs: batch[batch.length - 1].endMs});
      batch = [];
    }
  }
  if (batch.length) {
    captions.push({text: batch.map((word) => word.text).join(" "), startMs: batch[0].startMs, endMs: batch[batch.length - 1].endMs});
  }
  return captions;
}

function formatSrtTime(milliseconds) {
  const hours = Math.floor(milliseconds / 3600000);
  const minutes = Math.floor((milliseconds % 3600000) / 60000);
  const seconds = Math.floor((milliseconds % 60000) / 1000);
  const millis = milliseconds % 1000;
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")},${String(millis).padStart(3, "0")}`;
}

if (!fs.existsSync(source)) {
  throw new Error(`Narration recording not found: ${source}. Replace or add that file before previewing.`);
}
if (typeof ffmpeg !== "string" || !fs.existsSync(ffmpeg)) {
  throw new Error("The local FFmpeg binary is unavailable; reinstall project dependencies.");
}

fs.mkdirSync(publicDir, {recursive: true});
fs.mkdirSync(outDir, {recursive: true});

const narrationSeconds = readDurationSeconds(source);
const totalSeconds = production.introSeconds + narrationSeconds + production.outroSeconds;
const words = production.sections.flatMap(sectionWords);
const wordCount = words.length;
let elapsedWords = 0;
const sections = production.sections.map((section) => {
  const count = sectionWords(section).length;
  const startMs = Math.floor((elapsedWords / wordCount) * narrationSeconds * 1000);
  elapsedWords += count;
  const endMs = Math.floor((elapsedWords / wordCount) * narrationSeconds * 1000);
  return {id: section.id, startMs, endMs};
});

const converted = spawnSync(ffmpeg, [
  "-hide_banner", "-loglevel", "warning", "-y", "-fflags", "+discardcorrupt",
  "-err_detect", "ignore_err", "-i", source,
  "-vn", "-ac", "1", "-ar", String(sampleRate), "-c:a", "pcm_s16le",
  path.join(publicDir, "narration.wav"),
], {stdio: "inherit"});
if (converted.error) throw converted.error;
if (converted.status !== 0) throw new Error(`FFmpeg failed to convert narration (exit ${converted.status}).`);

fs.writeFileSync(
  path.join(publicDir, "narration-duration.json"),
  `${JSON.stringify({durationSeconds: narrationSeconds}, null, 2)}\n`,
);
fs.writeFileSync(
  path.join(publicDir, "production-timing.json"),
  `${JSON.stringify({source: "script-estimate", sections}, null, 2)}\n`,
);

const captions = makeCaptions(narrationSeconds, words);
fs.writeFileSync(
  path.join(publicDir, "production-captions.json"),
  `${JSON.stringify({source: "script-estimate", captions}, null, 2)}\n`,
);
fs.writeFileSync(
  path.join(outDir, "coyote-vs-acme.srt"),
  `${captions.map((caption, index) => (
    `${index + 1}\n${formatSrtTime(caption.startMs)} --> ${formatSrtTime(caption.endMs)}\n${caption.text}`
  )).join("\n\n")}\n`,
);

makeScore(totalSeconds);
makeSoundEffects(totalSeconds, sections.map((section) => (
  production.introSeconds + section.startMs / 1000
)));

const audioHash = crypto.createHash("sha256").update(fs.readFileSync(source)).digest("hex");
console.log(
  `Prepared ${narrationSeconds.toFixed(2)}s narration (${audioHash.slice(0, 12)}), ` +
  `${sections.length} estimated scenes, captions, score, and original sound cues.`,
);
