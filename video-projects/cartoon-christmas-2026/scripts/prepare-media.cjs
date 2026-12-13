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
const fps = 30;
const introSeconds = 4;
const outroSeconds = 16.544;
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
    if (size < headerSize || cursor + size > end) {
      break;
    }
    if (type === requestedType) {
      return {start: cursor + headerSize, end: cursor + size};
    }
    cursor += size;
  }
  return null;
}

function measureDurationSeconds(file) {
  const data = fs.readFileSync(file);
  const moov = findAtom(data, 0, data.length, "moov");
  const mvhd = moov && findAtom(data, moov.start, moov.end, "mvhd");
  if (!mvhd) {
    throw new Error(`Could not read the audio duration from the MP4 container: ${file}`);
  }
  const version = data[mvhd.start];
  const fields = mvhd.start + (version === 1 ? 20 : 12);
  const timescale = data.readUInt32BE(fields);
  const duration = version === 1
    ? Number(data.readBigUInt64BE(fields + 4))
    : data.readUInt32BE(fields + 4);
  if (!timescale || !duration) {
    throw new Error(`The narration file has an invalid duration: ${file}`);
  }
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

function tone(samples, start, frequency, duration, amplitude, kind = "bell") {
  const from = Math.max(0, Math.floor(start * sampleRate));
  const end = Math.min(samples.length, Math.ceil((start + duration) * sampleRate));
  const total = end - from;
  for (let i = 0; i < total; i++) {
    const t = i / sampleRate;
    const attack = Math.min(1, t * 38);
    const envelope = kind === "bell"
      ? attack * Math.exp(-t * 3.2)
      : attack * Math.max(0, 1 - t / duration) * Math.exp(-t * 2.6);
    const main = Math.sin(2 * Math.PI * frequency * t);
    const overtone = kind === "bell"
      ? 0.38 * Math.sin(2 * Math.PI * frequency * 2.72 * t) + 0.14 * Math.sin(2 * Math.PI * frequency * 4.18 * t)
      : 0.22 * Math.sin(2 * Math.PI * frequency * 1.5 * t);
    samples[from + i] += (main + overtone) * amplitude * envelope;
  }
}

function whoosh(samples, start, duration, amplitude) {
  const from = Math.max(0, Math.floor(start * sampleRate));
  const end = Math.min(samples.length, Math.ceil((start + duration) * sampleRate));
  let noiseState = Math.floor(start * 1000) + 71;
  for (let i = from; i < end; i++) {
    const progress = (i - from) / (end - from);
    noiseState = (noiseState * 16807) % 2147483647;
    const noise = (noiseState / 1073741823.5) - 1;
    const envelope = Math.pow(Math.sin(Math.PI * progress), 1.5);
    const frequency = 110 + 500 * progress;
    const sweep = Math.sin(2 * Math.PI * frequency * (i - from) / sampleRate);
    samples[i] += (noise * 0.6 + sweep * 0.4) * amplitude * envelope;
  }
}

function makeMusic() {
  const samples = new Float32Array(Math.ceil(totalSeconds * sampleRate));
  const beat = 60 / 92;
  const chords = [
    [196.0, 246.94, 293.66, 369.99],
    [164.81, 196.0, 246.94, 329.63],
    [130.81, 164.81, 196.0, 261.63],
    [146.83, 185.0, 220.0, 293.66],
  ];
  const melody = [587.33, 493.88, 440.0, 493.88, 392.0, 440.0, 493.88, 587.33];
  for (let step = 0, time = 0; time < totalSeconds; step++, time += beat / 2) {
    const bar = Math.floor(step / 8);
    const chord = chords[bar % chords.length];
    const note = chord[(step + Math.floor(step / 8)) % chord.length];
    tone(samples, time, note, beat * 0.8, 0.075, "pluck");
    if (step % 2 === 0) {
      const bass = chord[0] / 2;
      tone(samples, time, bass, beat * 1.6, 0.038, "pluck");
    }
    if (bar % 2 === 0 && step % 8 === 4) {
      tone(samples, time, melody[(bar + 1) % melody.length], beat * 1.7, 0.024, "bell");
    }
    if (step % 4 === 2) {
      const padTime = Math.floor(time * sampleRate);
      const padEnd = Math.min(samples.length, padTime + Math.floor(beat * 0.9 * sampleRate));
      for (let i = padTime; i < padEnd; i++) {
        const local = (i - padTime) / sampleRate;
        const envelope = Math.min(1, local * 12) * Math.exp(-local * 1.7);
        samples[i] += Math.sin(2 * Math.PI * chord[1] * local) * 0.009 * envelope;
      }
    }
  }
  const fadeIn = sampleRate * 2;
  const fadeOut = sampleRate * 8;
  for (let i = 0; i < samples.length; i++) {
    const inGain = Math.min(1, i / fadeIn);
    const outGain = Math.min(1, (samples.length - i) / fadeOut);
    samples[i] *= Math.min(inGain, outGain);
  }
  writeWav(path.join(publicDir, "holiday-score.wav"), samples);
}

function makeEffects() {
  const samples = new Float32Array(Math.ceil(totalSeconds * sampleRate));
  const sceneTimes = [0.6, 4, 4 + 0.07 * narrationSeconds, 4 + 0.185 * narrationSeconds,
    4 + 0.29 * narrationSeconds, 4 + 0.395 * narrationSeconds, 4 + 0.5 * narrationSeconds,
    4 + 0.605 * narrationSeconds, 4 + 0.71 * narrationSeconds, 4 + 0.805 * narrationSeconds,
    4 + 0.9 * narrationSeconds, totalSeconds - 14];
  for (let i = 0; i < sceneTimes.length; i++) {
    const t = sceneTimes[i];
    tone(samples, t, i === 0 ? 659.25 : 880 + (i % 3) * 110, 1.3, i < 2 ? 0.14 : 0.055, "bell");
    if (i > 0 && i < sceneTimes.length - 2) {
      tone(samples, t + 0.05, 1318.5, 0.8, 0.035, "bell");
      whoosh(samples, t, 0.85, 0.11);
      tone(samples, t + 0.38, 98, 0.2, 0.045, "pluck");
    }
    if (i === 0 || i === sceneTimes.length - 1) {
      tone(samples, t + 0.12, 1046.5, 1.8, 0.1, "bell");
    }
  }
  writeWav(path.join(publicDir, "holiday-fx.wav"), samples);
}

if (!fs.existsSync(source)) {
  throw new Error(`Narration recording not found: ${source}. Place the supplied recording at private-media/narration.m4a or pass its path.`);
}
if (!fs.existsSync(logo)) {
  throw new Error(`Existing TTR logo not found at ${logo}.`);
}
if (!ffmpeg || !fs.existsSync(ffmpeg)) {
  throw new Error("The local FFmpeg binary is unavailable; reinstall the project's dependencies.");
}

fs.mkdirSync(privateDir, {recursive: true});
fs.mkdirSync(publicDir, {recursive: true});
fs.mkdirSync(outDir, {recursive: true});
const narrationSeconds = measureDurationSeconds(source);
const totalSeconds = introSeconds + narrationSeconds + outroSeconds;
const destination = path.join(publicDir, "narration.wav");
execFileSync(ffmpeg, ["-hide_banner", "-loglevel", "error", "-y", "-i", source, "-vn", "-c:a", "pcm_s16le", destination], {stdio: "inherit"});
fs.writeFileSync(
  path.join(publicDir, "narration-duration.json"),
  `${JSON.stringify({durationSeconds: narrationSeconds}, null, 2)}\n`,
);
fs.copyFileSync(logo, path.join(publicDir, "trace-the-rater-logo.png"));
makeMusic();
makeEffects();
console.log(`Prepared narration (${narrationSeconds.toFixed(3)}s), original TTR logo, and generated score/effects.`);
