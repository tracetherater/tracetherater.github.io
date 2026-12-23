"use strict";

function countWords(text) {
  return String(text || "").trim().split(/\s+/).filter(Boolean).length;
}

function sectionWordCount(section) {
  return section.script.reduce((total, sentence) => total + countWords(sentence), 0);
}

function buildTimeline(sections, durationSeconds, fps) {
  const totalWords = sections.reduce((total, section) => total + sectionWordCount(section), 0);
  if (!totalWords) throw new Error("The production script has no words.");

  const durationInFrames = Math.ceil(durationSeconds * fps);
  let elapsedWords = 0;
  return sections.map((section, index) => {
    const from = Math.floor((elapsedWords / totalWords) * durationInFrames);
    elapsedWords += sectionWordCount(section);
    const end = index === sections.length - 1
      ? durationInFrames
      : Math.max(from + 1, Math.floor((elapsedWords / totalWords) * durationInFrames));
    return {...section, from, durationInFrames: end - from};
  });
}

function buildCaptions(sections, durationSeconds) {
  const words = sections.flatMap((section) => (
    section.script.flatMap((sentence) => sentence.trim().split(/\s+/).filter(Boolean))
  ));
  if (!words.length) throw new Error("The production script has no words for captions.");

  const groups = [];
  let current = [];
  for (const word of words) {
    current.push(word);
    if (current.length >= 7 || /[.!?]["')\]]?$/.test(word)) {
      groups.push(current);
      current = [];
    }
  }
  if (current.length) groups.push(current);

  let elapsedWords = 0;
  const durationMs = Math.round(durationSeconds * 1000);
  return groups.map((group) => {
    const startMs = Math.floor((elapsedWords / words.length) * durationMs);
    elapsedWords += group.length;
    const endMs = Math.max(startMs + 1, Math.floor((elapsedWords / words.length) * durationMs));
    return {
      text: group.join(" "),
      startMs,
      endMs: Math.min(endMs, durationMs),
      timestampMs: Math.floor((startMs + endMs) / 2),
      confidence: null
    };
  });
}

function formatVttTime(milliseconds) {
  const hours = Math.floor(milliseconds / 3600000);
  const minutes = Math.floor((milliseconds % 3600000) / 60000);
  const seconds = Math.floor((milliseconds % 60000) / 1000);
  const remainder = milliseconds % 1000;
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}.${String(remainder).padStart(3, "0")}`;
}

function toVtt(captions) {
  return `WEBVTT\n\n${captions.map((caption, index) => (
    `${index + 1}\n${formatVttTime(caption.startMs)} --> ${formatVttTime(caption.endMs)}\n${caption.text}`
  )).join("\n\n")}\n`;
}

module.exports = {buildCaptions, buildTimeline, countWords, toVtt};
