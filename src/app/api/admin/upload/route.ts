import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import { handleUpload, type HandleUploadBody } from "@vercel/blob/client";
import { put } from "@vercel/blob";
import { metric } from "@vercel/functions";
import { isAdminAuthenticated } from "@/lib/auth";

export const maxDuration = 300;

export async function POST(request: Request) {
  const startedAt = performance.now();
  const contentType = request.headers.get("content-type") ?? "";

  // 1) Direct-to-Vercel-Blob client multipart upload token handshake (supports 4K / multi-GB videos!)
  if (contentType.includes("application/json")) {
    try {
      const body = (await request.json()) as HandleUploadBody;
      const jsonResponse = await handleUpload({
        body,
        request,
        onBeforeGenerateToken: async () => {
          const authed = await isAdminAuthenticated();
          if (!authed) {
            throw new Error("Unauthorized");
          }
          return {
            allowedContentTypes: [
              "video/mp4",
              "video/webm",
              "video/quicktime",
              "image/webp",
              "image/jpeg",
              "image/png",
              "image/avif",
            ],
            maximumSizeInBytes: 2 * 1024 * 1024 * 1024, // 2 GB high-res 4K support
            addRandomSuffix: true,
          };
        },
        onUploadCompleted: async () => {
          metric("portfolio.blob_upload_completed", 1, { outcome: "success" });
        },
      });
      return NextResponse.json(jsonResponse);
    } catch (err) {
      console.error("[api/admin/upload] Blob token error:", err);
      metric("portfolio.blob_upload_completed", 1, { outcome: "error" });
      return NextResponse.json({ error: (err as Error).message }, { status: 400 });
    }
  }

  // 2) Multipart form upload (for posters, images, and local dev video uploads when BLOB_READ_WRITE_TOKEN is unset)
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Yetkisiz" }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");
    if (!(file instanceof File)) {
      return NextResponse.json({ error: "Dosya bulunamadı" }, { status: 400 });
    }

    const ext = (path.extname(file.name) || ".bin").toLowerCase().replace(/[^.a-z0-9]/g, "");
    const safeName = `${Date.now()}-${crypto.randomBytes(6).toString("hex")}${ext}`;

    if (process.env.BLOB_READ_WRITE_TOKEN) {
      const blob = await put(`03ajans/uploads/${safeName}`, file, {
        access: "public",
        contentType: file.type || "application/octet-stream",
      });
      metric("portfolio.media_uploaded", 1, { outcome: "success", target: "blob" });
      return NextResponse.json({ url: blob.url, size: file.size, contentType: file.type });
    }

    if (process.env.NODE_ENV === "production") {
      return NextResponse.json(
        { error: "BLOB_READ_WRITE_TOKEN tanımlı değil. Vercel Blob mağazasını projeye bağlayın." },
        { status: 500 }
      );
    }

    // Local development disk fallback (dev-only)
    const dir = path.join(process.cwd(), ".data", "uploads");
    fs.mkdirSync(dir, { recursive: true });
    const bytes = Buffer.from(await file.arrayBuffer());
    fs.writeFileSync(path.join(dir, safeName), bytes);
    metric("portfolio.media_uploaded", 1, { outcome: "success", target: "local" });
    return NextResponse.json({
      url: `/api/media/uploads/${safeName}`,
      size: file.size,
      contentType: file.type,
    });
  } catch (err) {
    console.error("[api/admin/upload] Upload failed:", err);
    metric("portfolio.media_uploaded", 1, { outcome: "error" });
    return NextResponse.json({ error: "Dosya yüklenemedi" }, { status: 500 });
  } finally {
    metric("portfolio.upload_duration_ms", performance.now() - startedAt);
  }
}