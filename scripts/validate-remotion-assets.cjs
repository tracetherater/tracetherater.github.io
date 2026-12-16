"use strict";

const fs = require("node:fs");
const path = require("node:path");

const projectRoot = process.cwd();
const manifestPath = path.resolve(projectRoot, process.argv[2] || "asset-manifest.json");
const publicRoot = path.resolve(projectRoot, "public");
const categories = new Set([
  "movies",
  "television",
  "food",
  "social-media",
  "people",
  "networks",
  "streaming",
  "music",
  "gaming",
  "companies",
  "miscellaneous",
  "logos",
  "backgrounds",
]);
let failed = false;
let readyCount = 0;
let requestedCount = 0;

const fail = (message) => {
  console.error(`Asset manifest error: ${message}`);
  failed = true;
};

const resolvePublicPath = (relativePath, description) => {
  if (typeof relativePath !== "string" || relativePath.length === 0 || path.isAbsolute(relativePath)) {
    fail(`${description} must be a non-empty path relative to public/.`);
    return null;
  }

  const resolved = path.resolve(publicRoot, relativePath.replace(/[\\/]/g, path.sep));
  const relative = path.relative(publicRoot, resolved);
  if (relative === ".." || relative.startsWith(`..${path.sep}`) || path.isAbsolute(relative)) {
    fail(`${description} escapes public/: ${relativePath}`);
    return null;
  }

  return resolved;
};

if (!fs.existsSync(manifestPath)) {
  console.error(`Asset manifest not found: ${manifestPath}`);
  process.exit(1);
}

let manifest;
try {
  manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
} catch (error) {
  console.error(`Could not read asset manifest: ${error.message}`);
  process.exit(1);
}

if (!manifest || typeof manifest !== "object" || manifest.schemaVersion !== 1 || !Array.isArray(manifest.assets)) {
  fail("expected schemaVersion 1 and an assets array.");
}

const seenPaths = new Set();
const seenExpectedPaths = new Set();
for (const [index, asset] of (manifest.assets || []).entries()) {
  const label = asset && asset.subject ? `"${asset.subject}"` : `asset ${index + 1}`;
  if (!asset || typeof asset !== "object") {
    fail(`entry ${index + 1} must be an object.`);
    continue;
  }

  if (!categories.has(asset.category)) {
    fail(`${label} has an unsupported category.`);
  }
  if (!Array.isArray(asset.usedIn) || asset.usedIn.length === 0) {
    fail(`${label} must identify at least one scene in usedIn.`);
  }

  if (asset.status === "ready") {
    for (const field of ["source", "license", "attribution"]) {
      if (typeof asset[field] !== "string" || asset[field].trim() === "") {
        fail(`${label} is ready but has no ${field} information.`);
      }
    }

    const resolved = resolvePublicPath(asset.path, `${label} path`);
    if (resolved) {
      const key = path.relative(publicRoot, resolved).toLowerCase();
      if (seenPaths.has(key)) {
        fail(`${label} duplicates another manifest path: ${asset.path}`);
      }
      seenPaths.add(key);

      if (!/\.(jpe?g|png|webp|svg)$/i.test(asset.path)) {
        fail(`${label} uses an unsupported image type: ${asset.path}`);
      } else if (!fs.existsSync(resolved) || !fs.statSync(resolved).isFile()) {
        fail(`${label} is marked ready but is missing from public/: ${asset.path}`);
      } else {
        readyCount++;
      }
    }
  } else if (asset.status === "requested") {
    if (asset.path) {
      fail(`${label} is requested but must not claim an installed path.`);
    }
    if (typeof asset.expectedPath === "string") {
      const expected = resolvePublicPath(asset.expectedPath, `${label} expectedPath`);
      if (expected) {
        const key = path.relative(publicRoot, expected).toLowerCase();
        if (seenExpectedPaths.has(key)) {
          fail(`${label} duplicates another requested path: ${asset.expectedPath}`);
        }
        seenExpectedPaths.add(key);
        if (fs.existsSync(expected)) {
          fail(`${label} has a file at its expectedPath; verify its rights, record provenance, and mark it ready.`);
        }
      }
    }
    if (typeof asset.fallback !== "string" || asset.fallback.trim() === "") {
      fail(`${label} needs a named fallback while the asset is unavailable.`);
    }
    requestedCount++;
    console.warn(
      `[typography fallback] ${label} — rights-cleared artwork not installed` +
        (asset.expectedPath ? ` (expected public/${asset.expectedPath})` : ""),
    );
  } else {
    fail(`${label} must use status "ready" or "requested".`);
  }
}

const visitSourceFiles = (directory) => {
  if (!fs.existsSync(directory)) {
    return [];
  }
  return fs.readdirSync(directory, {withFileTypes: true}).flatMap((entry) => {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      return visitSourceFiles(fullPath);
    }
    return /\.(jsx?|tsx?)$/i.test(entry.name) ? [fullPath] : [];
  });
};

const imageReference = /staticFile\(\s*["']([^"']+\.(?:jpe?g|png|webp|svg))["']\s*\)/gi;
for (const sourceFile of visitSourceFiles(path.resolve(projectRoot, "src"))) {
  const contents = fs.readFileSync(sourceFile, "utf8");
  for (const match of contents.matchAll(imageReference)) {
    const imagePath = match[1];
    const resolved = resolvePublicPath(imagePath, `staticFile() in ${path.relative(projectRoot, sourceFile)}`);
    if (!resolved) {
      continue;
    }
    if (!seenPaths.has(path.relative(publicRoot, resolved).toLowerCase())) {
      fail(`${path.relative(projectRoot, sourceFile)} references an image not registered as ready: ${imagePath}`);
    }
    if (!fs.existsSync(resolved) || !fs.statSync(resolved).isFile()) {
      fail(`${path.relative(projectRoot, sourceFile)} references a missing image: ${imagePath}`);
    }
  }
}

if (failed) {
  process.exit(1);
}

console.log(`Asset check passed: ${readyCount} installed asset(s), ${requestedCount} requested asset(s) using declared fallbacks.`);
