"use strict";

const fs = require("node:fs");
const path = require("node:path");
const https = require("node:https");
const {URL} = require("node:url");

const root = path.resolve(__dirname, "..");
const production = JSON.parse(fs.readFileSync(path.join(root, "production.json"), "utf8"));
const output = path.join(root, "out", "commons-candidates.json");
const allowedLicense = /^(?:public domain|pd(?:-.*)?|cc0|cc zero|cc by(?:-sa)?(?:\s|$)|cc-by(?:-sa)?(?:\s|$))/i;
const excludedLicense = /(?:\bnc\b|non.?commercial|\bnd\b|no.?derivatives|fair use|all rights reserved)/i;
const decodeHtml = (value) => String(value || "")
  .replace(/<[^>]*>/g, " ")
  .replace(/&amp;/g, "&")
  .replace(/&quot;/g, "\"")
  .replace(/&#39;|&apos;/g, "'")
  .replace(/&lt;/g, "<")
  .replace(/&gt;/g, ">")
  .replace(/\s+/g, " ")
  .trim();

function getJson(url) {
  return new Promise((resolve, reject) => {
    const request = https.get(url, {
      headers: {"User-Agent": "TraceTheRaterProduction/1.0 (Wikimedia Commons license-aware asset discovery)"},
      timeout: 20000,
    }, (response) => {
      let body = "";
      response.setEncoding("utf8");
      response.on("data", (chunk) => {
        body += chunk;
        if (body.length > 3_000_000) {
          request.destroy(new Error("Wikimedia Commons response exceeded 3 MB."));
        }
      });
      response.on("end", () => {
        if (response.statusCode !== 200) {
          reject(new Error(`Wikimedia Commons returned HTTP ${response.statusCode}.`));
          return;
        }
        try {
          resolve(JSON.parse(body));
        } catch (error) {
          reject(new Error(`Wikimedia Commons returned invalid JSON: ${error.message}`));
        }
      });
    });
    request.on("timeout", () => request.destroy(new Error("Wikimedia Commons request timed out.")));
    request.on("error", reject);
  });
}

function metadataValue(metadata, key) {
  return decodeHtml(metadata && metadata[key] && metadata[key].value);
}

function isReusableLicense(license) {
  return allowedLicense.test(license) && !excludedLicense.test(license);
}

async function findForSection(section) {
  const query = new URL("https://commons.wikimedia.org/w/api.php");
  query.searchParams.set("action", "query");
  query.searchParams.set("format", "json");
  query.searchParams.set("generator", "search");
  query.searchParams.set("gsrsearch", `filetype:bitmap ${section.visualSearch}`);
  query.searchParams.set("gsrnamespace", "6");
  query.searchParams.set("gsrlimit", "10");
  query.searchParams.set("prop", "imageinfo");
  query.searchParams.set("iiprop", "url|extmetadata");
  query.searchParams.set("iiurlwidth", "1400");

  const response = await getJson(query);
  const pages = Object.values((response.query && response.query.pages) || {});
  return pages.flatMap((page) => {
    const image = page.imageinfo && page.imageinfo[0];
    if (!image) return [];
    const metadata = image.extmetadata || {};
    const license = metadataValue(metadata, "LicenseShortName");
    const artist = metadataValue(metadata, "Artist");
    const licenseUrl = metadataValue(metadata, "LicenseUrl");
    const attribution = metadataValue(metadata, "Attribution");
    if (!isReusableLicense(license) || !licenseUrl || (!artist && !attribution)) return [];

    return [{
      title: page.title,
      source: `https://commons.wikimedia.org/wiki/${encodeURIComponent(page.title.replace(/ /g, "_"))}`,
      previewUrl: image.thumburl || image.url,
      license,
      licenseUrl,
      attribution: attribution || artist,
      description: metadataValue(metadata, "ImageDescription"),
      usedIn: [section.title],
      status: "review-required",
    }];
  });
}

async function main() {
  const byTitle = new Map();
  for (const section of production.sections) {
    const candidates = await findForSection(section);
    for (const candidate of candidates) {
      const existing = byTitle.get(candidate.title);
      if (existing) {
        existing.usedIn.push(section.title);
      } else {
        byTitle.set(candidate.title, candidate);
      }
    }
    console.log(`${section.title}: ${candidates.length} candidate(s) passed the license filter.`);
  }

  const results = [...byTitle.values()];
  fs.mkdirSync(path.dirname(output), {recursive: true});
  fs.writeFileSync(output, `${JSON.stringify({
    generatedAt: new Date().toISOString(),
    provider: "Wikimedia Commons",
    policy: "CC0, public-domain, CC BY, and CC BY-SA only; review each source and attribution before use.",
    candidates: results,
  }, null, 2)}\n`);
  console.log(`Saved ${results.length} license-filtered candidate(s) to ${output}.`);
  console.log("Candidates are not downloaded or placed in the render until a producer reviews and approves them.");
}

main().catch((error) => {
  console.error(`Commons asset search failed: ${error.message}`);
  process.exitCode = 1;
});
