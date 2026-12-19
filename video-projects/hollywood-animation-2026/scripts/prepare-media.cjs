#!/usr/bin/env node
"use strict";

const fs = require("node:fs");
const path = require("node:path");
const {execFileSync} = require("node:child_process");
const crypto = require("node:crypto");
const ffmpeg = require("ffmpeg-static");

const root = path.resolve(__dirname, "..");
const privateDir = path.join(root, "private-media");
const publicDir = path.join(root, "public");
const outDir = path.join(root, "out");
const production = JSON.parse(fs.readFileSync(path.join(root, "production.json"), "utf8"));
const source = path.resolve(process.argv[2] || path.join(root, production.narration));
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

function addBell(samples, start, frequency, duration, amplitude) {
  const from = Math.max(0, Math.floor(start * sampleRate));
  const end = Math.min(samples.length, Math.ceil((start + duration) * sampleRate));
  for (let i = from; i < end; i++) {
    const time = (i - from) / sampleRate;
    const envelope = Math.min(1, time * 35) * Math.exp(-time * 4);
    samples[i] += (
      Math.sin(2 * Math.PI * frequency * time) +
      0.28 * Math.sin(2 * Math.PI * frequency * 2.4 * time)
    ) * amplitude * envelope;
  }
}

function makeSoundEffects(durationSeconds, narrationSeconds) {
  const samples = new Float32Array(Math.ceil(durationSeconds * sampleRate));
  addBell(samples, 0.75, 659.25, 0.9, 0.09);
  addBell(samples, 0.92, 880, 0.75, 0.07);

  const totalWords = production.sections.reduce((total, section) => (
    total + section.script.join(" ").trim().split(/\s+/).filter(Boolean).length
  ), 0);
  let elapsedWords = 0;
  for (let index = 0; index < production.sections.length; index++) {
    if (index > 0) {
      const start = production.introSeconds + (elapsedWords / totalWords) * narrationSeconds;
      addBell(samples, start, 587.33 + (index % 3) * 110, 0.45, 0.035);
    }
    elapsedWords += production.sections[index].script.join(" ").trim().split(/\s+/).filter(Boolean).length;
  }

  const fadeOutSamples = Math.min(samples.length, sampleRate * 2);
  for (let i = 0; i < fadeOutSamples; i++) {
    samples[samples.length - fadeOutSamples + i] *= 1 - i / fadeOutSamples;
  }
  writeWav(path.join(publicDir, "sound-effects.wav"), samples);
}

function makeScriptWords(durationSeconds) {
  const tokens = production.sections.flatMap((section) => (
    section.script.flatMap((sentence) => sentence.trim().split(/\s+/).filter(Boolean))
  ));
  return tokens.map((text, index) => ({
    text,
    startMs: Math.floor((index / tokens.length) * durationSeconds * 1000),
    endMs: Math.max(
      Math.floor((index / tokens.length) * durationSeconds * 1000) + 1,
      Math.floor(((index + 1) / tokens.length) * durationSeconds * 1000),
    ),
    confidence: null,
  }));
}

function groupCaptionWords(words) {
  const captions = [];
  let current = [];
  for (const word of words) {
    current.push(word);
    const text = current.map((item) => item.text).join(" ");
    const duration = current[current.length - 1].endMs - current[0].startMs;
    if (current.length >= 7 || duration >= 2800 || /[.!?]["')\]]?$/.test(word.text)) {
      captions.push({
        text,
        startMs: current[0].startMs,
        endMs: current[current.length - 1].endMs,
      });
      current = [];
    }
  }
  if (current.length) {
    captions.push({
      text: current.map((item) => item.text).join(" "),
      startMs: current[0].startMs,
      endMs: current[current.length - 1].endMs,
    });
  }
  return captions;
}

function normalizeWord(word) {
  return String(word || "").toLowerCase().replace(/[^a-z0-9]/g, "");
}

function findScriptAnchor(script, spokenWords, fromIndex) {
  const anchor = script
    .split(/\s+/)
    .map(normalizeWord)
    .filter(Boolean)
    .slice(0, 5);
  if (anchor.length < 3) return -1;

  for (let start = fromIndex; start < spokenWords.length; start++) {
    let matched = 0;
    let cursor = start;
    const searchLimit = Math.min(spokenWords.length, start + anchor.length + 3);
    while (cursor < searchLimit && matched < anchor.length) {
      if (normalizeWord(spokenWords[cursor].text) === anchor[matched]) matched++;
      cursor++;
    }
    if (matched >= Math.min(3, anchor.length)) return start;
  }
  return -1;
}

function makeSectionTiming(wordData, durationSeconds) {
  const spokenWords = wordData.words || [];
  const totalWords = production.sections.reduce((total, section) => (
    total + section.script.join(" ").trim().split(/\s+/).filter(Boolean).length
  ), 0);
  let elapsedWords = 0;
  let spokenCursor = 0;
  let previousStartMs = 0;
  const starts = production.sections.map((section, index) => {
    const fallbackMs = Math.round((elapsedWords / totalWords) * durationSeconds * 1000);
    let startMs = fallbackMs;
    if (wordData.source === "faster-whisper-local" && index > 0) {
      const anchor = findScriptAnchor(section.script[0], spokenWords, spokenCursor);
      if (anchor >= 0) {
        startMs = spokenWords[anchor].startMs;
        spokenCursor = anchor + 1;
      }
    }
    if (index === 0) startMs = 0;
    startMs = Math.min(
      Math.round(durationSeconds * 1000),
      Math.max(previousStartMs, Math.round(startMs)),
    );
    previousStartMs = startMs;
    elapsedWords += section.script.join(" ").trim().split(/\s+/).filter(Boolean).length;
    return startMs;
  });

  return {
    source: wordData.source,
    sections: starts.map((startMs, index) => ({
      startMs,
      endMs: starts[index + 1] === undefined
        ? Math.round(durationSeconds * 1000)
        : starts[index + 1],
    })),
  };
}

function makeSrt(captions) {
  const timestamp = (milliseconds) => {
    const time = Math.max(0, milliseconds);
    const hours = Math.floor(time / 3600000);
    const minutes = Math.floor((time % 3600000) / 60000);
    const seconds = Math.floor((time % 60000) / 1000);
    const millis = time % 1000;
    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")},${String(millis).padStart(3, "0")}`;
  };
  return captions.map((caption, index) => (
    `${index + 1}\n${timestamp(caption.startMs)} --> ${timestamp(caption.endMs)}\n${caption.text}`
  )).join("\n\n") + "\n";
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
const totalSeconds = production.introSeconds + narrationSeconds + production.outroSeconds;
const audioSha256 = crypto.createHash("sha256").update(fs.readFileSync(source)).digest("hex");
execFileSync(ffmpeg, [
  "-hide_banner", "-loglevel", "error", "-y", "-i", source,
  "-vn", "-c:a", "pcm_s16le", path.join(publicDir, "narration.wav"),
], {stdio: "inherit"});
fs.writeFileSync(
  path.join(publicDir, "narration-duration.json"),
  `${JSON.stringify({durationSeconds: narrationSeconds}, null, 2)}\n`,
);
fs.copyFileSync(logo, path.join(publicDir, "trace-the-rater-logo.png"));
makeScore(totalSeconds);
makeSoundEffects(totalSeconds, narrationSeconds);

const localCaptionPath = path.join(publicDir, "captions.local.json");
let wordData = {source: "script-estimate", words: makeScriptWords(narrationSeconds)};
if (fs.existsSync(localCaptionPath)) {
  const localCaptions = JSON.parse(fs.readFileSync(localCaptionPath, "utf8"));
  if (localCaptions.audioSha256 === audioSha256 && Array.isArray(localCaptions.words) && localCaptions.words.length) {
    wordData = localCaptions;
  } else {
    console.warn("Ignoring local Whisper captions because they do not match the current narration file.");
  }
}
const captions = groupCaptionWords(wordData.words);
const timing = makeSectionTiming(wordData, narrationSeconds);
fs.writeFileSync(
  path.join(publicDir, "production-captions.json"),
  `${JSON.stringify({source: wordData.source, captions}, null, 2)}\n`,
);
fs.writeFileSync(
  path.join(publicDir, "production-timing.json"),
  `${JSON.stringify(timing, null, 2)}\n`,
);
fs.writeFileSync(path.join(outDir, "trace-the-rater.srt"), makeSrt(captions));
console.log(
  `Prepared narration (${narrationSeconds.toFixed(3)}s), ${wordData.source} captions, ` +
  "local music and original transition effects.",
);
