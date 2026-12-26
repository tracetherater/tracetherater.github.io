import {mkdir, readFile, writeFile} from "node:fs/promises";
import path from "node:path";
import {fileURLToPath} from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const topicsPath = path.join(projectRoot, "src", "data", "image-topics.json");
const manifestPath = path.join(projectRoot, "src", "data", "fetched-images.json");
const imageDirectory = path.join(projectRoot, "public", "fetched-images");
const userAgent = "TraceTheRaterRemotionImageFetcher/1.0 (https://tracetherater.github.io/; Wikimedia image downloads)";
const minimumLongSide = 960;
const minimumShortSide = 350;
const maximumImageBytes = 30 * 1024 * 1024;
const allowedExtensions = new Set([".jpg", ".jpeg", ".png", ".webp"]);
const excludedFileName = /(?:^|[^a-z0-9])(?:flags?|icons?|logos?|maps?|coat[-_ ]of[-_ ]arms|seals?|symbols?|emblems?|banners?|locators?|signatures?|wordmarks?|commons[-_ ]logo)(?=$|[^a-z0-9])/i;
const acceptedLicense = /^(?:public domain|pd(?:[-\s].*)?|cc0(?:\s|$)|cc[- ]by(?:-sa)?(?:\s|$))/i;
const excludedLicense = /(?:\bnc\b|non.?commercial|\bnd\b|no.?derivatives|fair use|all rights reserved)/i;

export class WikimediaHttpError extends Error {
  constructor(status, url) {
    super(`Wikimedia returned HTTP ${status} for ${url}.`);
    this.status = status;
  }
}

async function fetchResource(url, consumeResponse) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 30000);

  try {
    const response = await fetch(url, {
      headers: {"User-Agent": userAgent},
      redirect: "follow",
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new WikimediaHttpError(response.status, url);
    }

    return await consumeResponse(response);
  } finally {
    clearTimeout(timeout);
  }
}

async function fetchJson(url) {
  return fetchResource(url, async (response) => {
    try {
      return await response.json();
    } catch (error) {
      throw new Error(`Wikimedia returned invalid JSON for ${url}: ${error.message}`);
    }
  });
}

function articleUrl(title, endpoint) {
  const encodedTitle = encodeURIComponent(title.trim().replace(/\s+/g, "_"));
  return `https://en.wikipedia.org/api/rest_v1/page/${endpoint}/${encodedTitle}`;
}

export function isExcludedFile(title, caption = "") {
  const fileName = String(title || "").split(":").pop() || "";
  const extension = path.extname(fileName).toLowerCase();
  return extension === ".svg" ||
    !allowedExtensions.has(extension) ||
    excludedFileName.test(`${fileName} ${caption}`);
}

export function isHighResolution(width, height) {
  return Number.isFinite(width) &&
    Number.isFinite(height) &&
    Math.max(width, height) >= minimumLongSide &&
    Math.min(width, height) >= minimumShortSide &&
    Math.max(width, height) / Math.min(width, height) <= 3.2;
}

function decodeMetadata(value) {
  return String(value || "")
    .replace(/<[^>]*>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, "\"")
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();
}

function metadataText(metadata, key) {
  return decodeMetadata(metadata?.[key]?.value);
}

export function isReusableLicense(name) {
  return acceptedLicense.test(name) && !excludedLicense.test(name);
}

function sourceWidth(source) {
  const match = new URL(source, "https://en.wikipedia.org").pathname.match(/\/(\d+)px-[^/]+$/);
  return match ? Number(match[1]) : null;
}

export function largestUsableSource(item) {
  const variants = [...(item.srcset || [])]
    .filter((variant) => typeof variant.src === "string")
    .map((variant) => ({
      source: new URL(variant.src, "https://en.wikipedia.org").href,
      width: sourceWidth(variant.src),
    }))
    .filter((variant) => variant.width >= minimumLongSide)
    .sort((a, b) => b.width - a.width);

  return variants[0] || null;
}

function summarySource(summary) {
  const image = summary?.originalimage;
  if (!image?.source || !isHighResolution(image.width, image.height)) {
    return null;
  }

  const fileName = decodeURIComponent(new URL(image.source).pathname.split("/").pop() || "");
  return {
    title: `File:${fileName}`,
    source: image.source,
    width: image.width,
    height: image.height,
    caption: summary?.description || summary?.title || "",
  };
}

function mediaListSource(item) {
  if (!item || item.type !== "image" || isExcludedFile(item.title, item.caption?.text)) {
    return null;
  }

  const selected = largestUsableSource(item);
  if (!selected) {
    return null;
  }

  return {
    title: item.title,
    source: selected.source,
    width: selected.width,
    caption: item.caption?.text || "",
  };
}

async function getFileMetadata(title) {
  const url = new URL("https://commons.wikimedia.org/w/api.php");
  url.searchParams.set("action", "query");
  url.searchParams.set("format", "json");
  url.searchParams.set("prop", "imageinfo");
  url.searchParams.set("iiprop", "url|size|extmetadata");
  url.searchParams.set("titles", title);

  const response = await fetchJson(url);
  const page = Object.values(response.query?.pages || {})[0];
  const image = page?.imageinfo?.[0];
  if (!image) {
    return null;
  }

  const metadata = image.extmetadata || {};
  const license = metadataText(metadata, "LicenseShortName");
  const licenseUrl = metadataText(metadata, "LicenseUrl");
  const attribution = metadataText(metadata, "Attribution") || metadataText(metadata, "Artist");
  if (!isReusableLicense(license) || !licenseUrl || !attribution) {
    return null;
  }

  if (!isHighResolution(image.width, image.height)) {
    return null;
  }

  return {
    license,
    licenseUrl,
    attribution,
    width: image.width,
    height: image.height,
    sourcePage: image.descriptionurl || `https://commons.wikimedia.org/wiki/${encodeURIComponent(title.replace(/ /g, "_"))}`,
  };
}

async function findEligibleImage(mediaItems, summary) {
  const orderedItems = [...mediaItems].sort((a, b) => Number(b.leadImage) - Number(a.leadImage));
  const candidates = orderedItems.map(mediaListSource).filter(Boolean);
  const summaryCandidate = summarySource(summary);
  if (summaryCandidate && !candidates.some((candidate) => candidate.title === summaryCandidate.title)) {
    candidates.push(summaryCandidate);
  }

  for (const candidate of candidates) {
    if (isExcludedFile(candidate.title)) {
      continue;
    }

    const metadata = await getFileMetadata(candidate.title);
    if (metadata) {
      return {...candidate, ...metadata};
    }
  }

  return null;
}

function validateTopics(topics) {
  if (!Array.isArray(topics) || topics.length === 0) {
    throw new Error("src/data/image-topics.json must contain a non-empty topics array.");
  }

  const keys = new Set();
  for (const topic of topics) {
    if (
      !topic ||
      typeof topic.key !== "string" ||
      !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(topic.key) ||
      typeof topic.title !== "string" ||
      !topic.title.trim()
    ) {
      throw new Error("Each topic needs a lowercase kebab-case key and a non-empty Wikipedia article title.");
    }
    if (keys.has(topic.key)) {
      throw new Error(`Duplicate topic key: ${topic.key}`);
    }
    keys.add(topic.key);
  }
}

async function downloadImage(candidate, key) {
  const extensionByType = {
    "image/jpeg": ".jpg",
    "image/png": ".png",
    "image/webp": ".webp",
  };
  const {extension, data} = await fetchResource(candidate.source, async (response) => {
    const contentType = response.headers.get("content-type")?.split(";")[0].trim().toLowerCase();
    const resolvedExtension = extensionByType[contentType];

    if (!resolvedExtension) {
      throw new Error(`Unsupported image content type "${contentType || "unknown"}" for ${candidate.title}.`);
    }

    const sizeHeader = Number(response.headers.get("content-length"));
    if (sizeHeader > maximumImageBytes) {
      throw new Error(`Image exceeds the 30 MB download limit: ${candidate.title}.`);
    }

    const imageData = Buffer.from(await response.arrayBuffer());
    if (imageData.length === 0 || imageData.length > maximumImageBytes) {
      throw new Error(`Downloaded image is empty or exceeds the 30 MB download limit: ${candidate.title}.`);
    }

    return {extension: resolvedExtension, data: imageData};
  });

  const filename = `${key}-1${extension}`;
  await writeFile(path.join(imageDirectory, filename), data);
  return `fetched-images/${filename}`;
}

async function runTopic(topic) {
  let summary;
  try {
    summary = await fetchJson(articleUrl(topic.title, "summary"));
  } catch (error) {
    if (error instanceof WikimediaHttpError && error.status === 404) {
      return {path: null, status: "missing", reason: `Wikipedia article not found: ${topic.title}`};
    }
    throw error;
  }

  let mediaItems = [];
  try {
    const mediaList = await fetchJson(articleUrl(summary.title || topic.title, "media-list"));
    mediaItems = Array.isArray(mediaList.items) ? mediaList.items : [];
  } catch (error) {
    if (!(error instanceof WikimediaHttpError && error.status === 404)) {
      throw error;
    }
  }

  const candidate = await findEligibleImage(mediaItems, summary);
  if (!candidate) {
    return {
      path: null,
      status: "missing",
      reason: "No high-resolution image with accepted reuse terms and attribution was found.",
    };
  }

  const localPath = await downloadImage(candidate, topic.key);
  return {
    path: localPath,
    status: "downloaded",
    article: summary.title || topic.title,
    caption: candidate.caption,
    source: candidate.sourcePage,
    license: candidate.license,
    licenseUrl: candidate.licenseUrl,
    attribution: candidate.attribution,
    width: candidate.width,
    height: candidate.height,
  };
}

export async function main() {
  const configuration = JSON.parse(await readFile(topicsPath, "utf8"));
  validateTopics(configuration.topics);
  await mkdir(imageDirectory, {recursive: true});

  const images = {};
  for (const topic of configuration.topics) {
    const result = await runTopic(topic);
    images[topic.key] = result;
    console.log(result.path
      ? `${topic.key}: downloaded ${result.path} (${result.license})`
      : `${topic.key}: ${result.reason}`);
  }

  await mkdir(path.dirname(manifestPath), {recursive: true});
  await writeFile(manifestPath, `${JSON.stringify({
    generatedAt: new Date().toISOString(),
    provider: "Wikimedia",
    images,
  }, null, 2)}\n`);
  console.log(`Wrote image manifest to ${path.relative(projectRoot, manifestPath)}.`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((error) => {
    console.error(`Image fetch failed: ${error.message}`);
    process.exitCode = 1;
  });
}
