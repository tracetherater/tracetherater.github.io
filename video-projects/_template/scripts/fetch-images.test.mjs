import test from "node:test";
import assert from "node:assert/strict";
import {
  isExcludedFile,
  isHighResolution,
  isReusableLicense,
  largestUsableSource,
} from "./fetch-images.mjs";

test("rejects SVGs, flags, icons, and logos", () => {
  assert.equal(isExcludedFile("File:City_flag.jpg"), true);
  assert.equal(isExcludedFile("File:Small_icon.png"), true);
  assert.equal(isExcludedFile("File:Artwork.svg"), true);
  assert.equal(isExcludedFile("File:Poster.jpg"), false);
  assert.equal(isExcludedFile("File:Image.jpg", "The country's flag"), true);
});

test("requires large images with reasonable proportions", () => {
  assert.equal(isHighResolution(1280, 720), true);
  assert.equal(isHighResolution(300, 200), false);
  assert.equal(isHighResolution(1280, 100), false);
  assert.equal(isHighResolution(1600, 400), false);
});

test("selects the largest available high-resolution media-list variant", () => {
  const selected = largestUsableSource({
    srcset: [
      {src: "//upload.wikimedia.org/thumb/320px-Poster.jpg", scale: "1x"},
      {src: "//upload.wikimedia.org/thumb/1280px-Poster.jpg", scale: "2x"},
    ],
  });
  assert.equal(selected.width, 1280);
  assert.equal(selected.source, "https://upload.wikimedia.org/thumb/1280px-Poster.jpg");
});

test("does not select low-resolution media-list variants", () => {
  assert.equal(largestUsableSource({
    srcset: [{src: "//upload.wikimedia.org/thumb/500px-Icon.jpg", scale: "1x"}],
  }), null);
});

test("accepts common reusable licenses but rejects noncommercial and no-derivatives terms", () => {
  assert.equal(isReusableLicense("CC BY-SA 4.0"), true);
  assert.equal(isReusableLicense("CC-BY 4.0"), true);
  assert.equal(isReusableLicense("Public domain"), true);
  assert.equal(isReusableLicense("CC BY-NC 4.0"), false);
  assert.equal(isReusableLicense("CC BY-ND 4.0"), false);
});
