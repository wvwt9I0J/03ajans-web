import fs from "node:fs";
import path from "node:path";
import { del } from "@vercel/blob";

// Core hero/section videos used on static marketing pages — never delete even if referenced in a custom clip
const PROTECTED_PATTERNS = [
  "/03ajans/videos/ana1.mp4",
  "/03ajans/videos/ana-2.mp4",
  "/03ajans/videos/ana-3.mp4",
  "/03ajans/videos/ana-4.mp4",
  "/03ajans/videos/ana-5.mp4",
];

function isProtectedUrl(url: string): boolean {
  return PROTECTED_PATTERNS.some((p) => url.endsWith(p));
}

function isVercelBlobUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.hostname.endsWith(".blob.vercel-storage.com");
  } catch {
    return false;
  }
}

export async function cleanupStoredMediaUrls(
  candidateUrls: (string | null | undefined)[],
  stillReferencedUrls: Set<string>
): Promise<number> {
  const unique = Array.from(
    new Set(
      candidateUrls
        .map((u) => u?.trim() ?? "")
        .filter((u) => u.length > 0 && !stillReferencedUrls.has(u) && !isProtectedUrl(u))
    )
  );

  if (unique.length === 0) return 0;

  let deletedCount = 0;

  const blobTargets = unique.filter(isVercelBlobUrl);
  if (blobTargets.length > 0 && process.env.BLOB_READ_WRITE_TOKEN) {
    try {
      await del(blobTargets);
      deletedCount += blobTargets.length;
    } catch (err) {
      console.error("[blob-cleanup] Failed to delete Vercel Blob asset(s):", err);
    }
  }

  for (const u of unique) {
    if (u.startsWith("/api/media/uploads/")) {
      const fileName = u.slice("/api/media/uploads/".length);
      if (/^[a-z0-9._-]+$/i.test(fileName) && !fileName.includes("..")) {
        const localPath = path.join(process.cwd(), ".data", "uploads", fileName);
        try {
          if (fs.existsSync(localPath)) {
            fs.unlinkSync(localPath);
            deletedCount += 1;
          }
        } catch (err) {
          console.error("[blob-cleanup] Failed to unlink local upload:", err);
        }
      }
    }
  }

  return deletedCount;
}