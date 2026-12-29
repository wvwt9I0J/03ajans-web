import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { put } from "@vercel/blob";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, "..");

// Load .env.local if BLOB_READ_WRITE_TOKEN isn't in env
const envPath = path.join(projectRoot, ".env.local");
if (!process.env.BLOB_READ_WRITE_TOKEN && fs.existsSync(envPath)) {
  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
    if (m && !process.env[m[1]]) {
      process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
    }
  }
}

if (!process.env.BLOB_READ_WRITE_TOKEN) {
  console.error("BLOB_READ_WRITE_TOKEN is missing in env or .env.local");
  process.exit(1);
}

const manifestPath = path.join(projectRoot, "src", "data", "media-manifest.json");
const blobMapPath = path.join(projectRoot, "src", "data", "blob-urls.json");
const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
const existing = fs.existsSync(blobMapPath) ? JSON.parse(fs.readFileSync(blobMapPath, "utf8")) : {};

const videos = manifest.videos ?? [];
console.log(`[Blob Sync] Uploading ${videos.length} Go-optimized videos to dedicated 03ajans-media store...`);

let uploaded = 0;
let skipped = 0;
const concurrency = 4;
let cursor = 0;

async function worker() {
  while (cursor < videos.length) {
    const v = videos[cursor++];
    if (existing[v.id]) {
      skipped++;
      continue;
    }
    const filePath = path.join(projectRoot, v.localFile);
    if (!fs.existsSync(filePath)) continue;
    const buffer = fs.readFileSync(filePath);
    const blob = await put(`03ajans/videos/${v.id}.mp4`, buffer, {
      access: "public",
      contentType: "video/mp4",
      addRandomSuffix: false,
      allowOverwrite: true,
    });
    existing[v.id] = blob.url;
    uploaded++;
    console.log(`  [${uploaded + skipped}/${videos.length}] ${v.id}.mp4 -> ${blob.url}`);
  }
}

await Promise.all(Array.from({ length: concurrency }, () => worker()));
fs.writeFileSync(blobMapPath, JSON.stringify(existing, null, 2) + "\n", "utf8");
console.log(`[Blob Sync] Done! Uploaded: ${uploaded}, Skipped: ${skipped}. Saved src/data/blob-urls.json`);