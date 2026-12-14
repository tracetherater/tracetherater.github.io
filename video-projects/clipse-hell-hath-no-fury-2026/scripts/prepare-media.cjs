#!/usr/bin/env node
"use strict";

const fs = require("node:fs");
const path = require("node:path");
const {spawnSync} = require("node:child_process");
const ffmpeg = require("ffmpeg-static");

const root = path.resolve(__dirname, "..");
const source = path.resolve(process.argv[2] || path.join(root, "private-media", "body.mp4"));
const publicDir = path.join(root, "public");
const outputVideo = path.join(publicDir, "presenter.mp4");
const outputAudio = path.join(publicDir, "narration.wav");
const sampleRate = 22050;

function run(args) {
  const result = spawnSync(ffmpeg, ["-hide_banner", "-loglevel", "error", "-y", ...args], {stdio: "inherit"});
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`FFmpeg failed with exit code ${result.status}.`);
}

function durationSeconds(file) {
  const result = spawnSync(ffmpeg, ["-hide_banner", "-i", file], {encoding: "utf8"});
  const output = `${result.stdout || ""}\n${result.stderr || ""}`;
  const match = output.match(/Duration:\s*(\d+):(\d+):(\d+(?:\.\d+)?)/);
  if (!match) throw new Error(`Could not read the recording duration: ${output.trim()}`);
  const seconds = Number(match[1]) * 3600 + Number(match[2]) * 60 + Number(match[3]);
  if (!Number.isFinite(seconds) || seconds <= 0) throw new Error(`Invalid recording duration: ${seconds}`);
  return seconds;
}

function isCurrent(file, sourceTime) {
  return fs.existsSync(file) && fs.statSync(file).mtimeMs >= sourceTime;
}

function writeWav(file, samples) {
  const dataBytes = samples.length * 2;
  const output = Buffer.allocUnsafe(44 + dataBytes);
  output.write("RIFF", 0);
  output.writeUInt32LE(36 + dataBytes, 4);
  output.write("WAVE", 8);
  output.write("fmt ", 12);
  output.writeUInt32LE(16, 16);
  output.writeUInt16LE(1, 20);
  output.writeUInt16LE(1, 22);
  output.writeUInt32LE(sampleRate, 24);
  output.writeUInt32LE(sampleRate * 2, 28);
  output.writeUInt16LE(2, 32);
  output.writeUInt16LE(16, 34);
  output.write("data", 36);
  output.writeUInt32LE(dataBytes, 40);
  for (let i = 0; i < samples.length; i++) {
    output.writeInt16LE(Math.round(Math.max(-1, Math.min(1, samples[i])) * 32767), 44 + i * 2);
  }
  fs.writeFileSync(file, output);
}

function addTone(samples, start, frequency, duration, volume, waveform = "sine") {
  const from = Math.max(0, Math.floor(start * sampleRate));
  const end = Math.min(samples.length, Math.ceil((start + duration) * sampleRate));
  for (let i = from; i < end; i++) {
    const t = (i - from) / sampleRate;
    const fade = Math.min(1, t * 45) * Math.max(0, 1 - t / duration);
    const phase = 2 * Math.PI * frequency * t;
    samples[i] += (waveform === "triangle" ? (2 / Math.PI) * Math.asin(Math.sin(phase)) : Math.sin(phase)) * volume * fade;
  }
}

function addKick(samples, start, volume) {
  const from = Math.max(0, Math.floor(start * sampleRate));
  const end = Math.min(samples.length, from + Math.floor(0.24 * sampleRate));
  for (let i = from; i < end; i++) {
    const t = (i - from) / sampleRate;
    const frequency = 43 + 54 * Math.exp(-t * 22);
    samples[i] += Math.sin(2 * Math.PI * frequency * t) * volume * Math.exp(-t * 19);
  }
}

function addNoiseHit(samples, start, duration, volume, seed) {
  const from = Math.max(0, Math.floor(start * sampleRate));
  const end = Math.min(samples.length, Math.ceil((start + duration) * sampleRate));
  let state = seed | 0;
  for (let i = from; i < end; i++) {
    state = (state * 16807) % 2147483647;
    const t = (i - from) / sampleRate;
    const fade = Math.max(0, 1 - t / duration);
    samples[i] += ((state / 1073741823.5) - 1) * volume * fade * fade;
  }
}

function createScore(seconds) {
  const samples = new Float32Array(Math.ceil(seconds * sampleRate));
  const beat = 60 / 88;
  const chords = [
    [146.83, 174.61, 220, 261.63],
    [130.81, 155.56, 196, 233.08],
    [116.54, 146.83, 174.61, 220],
    [130.81, 164.81, 196, 246.94],
  ];
  for (let step = 0, time = 0; time < seconds; step++, time += beat / 2) {
    const bar = Math.floor(step / 8);
    const chord = chords[bar % chords.length];
    if (step % 4 === 0 || step % 4 === 3) addKick(samples, time, step % 8 === 0 ? 0.34 : 0.2);
    if (step % 8 === 4) addNoiseHit(samples, time, 0.16, 0.12, step + 359);
    if (step % 2 === 1) addNoiseHit(samples, time, 0.045, 0.035, step + 97);
    if (step % 2 === 0) {
      addTone(samples, time, chord[step % 4], beat * 0.78, 0.042, "triangle");
      addTone(samples, time, chord[0] / 2, beat * 0.78, 0.06);
    }
    if (step % 8 === 6) addTone(samples, time, chord[2], beat * 0.7, 0.025);
  }
  const fadeIn = sampleRate * 1.5;
  const fadeOut = sampleRate * 3.5;
  for (let i = 0; i < samples.length; i++) {
    samples[i] *= Math.min(1, i / fadeIn, (samples.length - i) / fadeOut);
  }
  writeWav(path.join(publicDir, "score.wav"), samples);
}

function createEffects(seconds) {
  const samples = new Float32Array(Math.ceil(seconds * sampleRate));
  const transitionCount = 8;
  const firstTransition = 3.5;
  const spacing = Math.max(7, (seconds - firstTransition - 3) / (transitionCount - 1));
  for (let index = 0; index < transitionCount; index++) {
    const time = firstTransition + index * spacing;
    addNoiseHit(samples, time, 0.42, 0.13, index + 903);
    addKick(samples, time + 0.13, 0.12);
    addTone(samples, time + 0.13, 740 + (index % 3) * 110, 0.48, 0.07);
  }
  addTone(samples, 0.05, 880, 0.7, 0.1);
  addTone(samples, 0.21, 1174.66, 0.8, 0.075);
  writeWav(path.join(publicDir, "sound-effects.wav"), samples);
}

if (!ffmpeg || !fs.existsSync(ffmpeg)) throw new Error("The project's FFmpeg binary is unavailable.");
if (!fs.existsSync(source)) throw new Error(`Recording not found: ${source}`);

fs.mkdirSync(path.join(root, "private-media"), {recursive: true});
fs.mkdirSync(publicDir, {recursive: true});
fs.mkdirSync(path.join(root, "out"), {recursive: true});
const sourceTime = fs.statSync(source).mtimeMs;
const duration = durationSeconds(source);

if (!isCurrent(outputVideo, sourceTime)) {
  run(["-i", source, "-map", "0:v:0", "-vf", "scale=720:1280", "-an", "-c:v", "libx264", "-preset", "ultrafast", "-crf", "22", "-pix_fmt", "yuv420p", "-movflags", "+faststart", outputVideo]);
}
if (!isCurrent(outputAudio, sourceTime)) {
  run(["-i", source, "-map", "0:a:0", "-vn", "-ac", "1", "-ar", String(sampleRate), "-c:a", "pcm_s16le", outputAudio]);
}
fs.writeFileSync(path.join(publicDir, "narration-duration.json"), `${JSON.stringify({durationSeconds: duration}, null, 2)}\n`);

const modelPath = path.join(publicDir, "selfie_segmenter.tflite");
const wasmSource = path.join(root, "node_modules", "@mediapipe", "tasks-vision", "wasm");
if (!fs.existsSync(modelPath) || !fs.existsSync(wasmSource)) {
  throw new Error("The MediaPipe selfie-segmentation model and installed WASM assets are required.");
}
fs.cpSync(wasmSource, path.join(publicDir, "mediapipe", "wasm"), {recursive: true});
fs.copyFileSync(path.resolve(root, "..", "..", "assets", "trace-the-rater-logo.png"), path.join(publicDir, "trace-the-rater-logo.png"));
createScore(duration + 5);
createEffects(duration + 5);
console.log(`Prepared presenter and narration (${duration.toFixed(2)}s), local segmentation assets, score, and effects.`);
