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
  const blobToken = process.env.BLOB_READ_WRITE_TOKEN?.trim() || undefined;

  // 1) Direct-to-Vercel-Blob client multipart upload token handshake (supports 4K / up to 2 GB videos)
  if (contentType.includes("application/json")) {
    try {
      const body = (await request.json()) as HandleUploadBody;
      const jsonResponse = await handleUpload({
        body,
        request,
        token: blobToken,
        onBeforeGenerateToken: async () => {
          const authed = await isAdminAuthenticated();
          if (!authed) {
            throw new Error("UNAUTHORIZED");
          }
          return {
            // Wildcards accept MP4, MOV, MKV, WebM, M4V, WebP, PNG, JPEG, AVIF and empty Windows MIME types
            allowedContentTypes: ["video/*", "image/*", "application/octet-stream"],
            maximumSizeInBytes: 2 * 1024 * 1024 * 1024, // 2 GB 4K master support
            addRandomSuffix: true,
            validUntil: Date.now() + 2 * 60 * 60 * 1000, // 2 hours for large uploads on slower connections
          };
        },
      });
      metric("portfolio.blob_token_issued", 1, { outcome: "success" });
      return NextResponse.json(jsonResponse);
    } catch (err) {
      const msg = (err as Error).message || "Yükleme anahtarı alınamadı";
      console.error("[api/admin/upload] Blob token error:", err);
      metric("portfolio.blob_token_issued", 1, { outcome: "error" });
      if (msg === "UNAUTHORIZED") {
        return NextResponse.json(
          { error: "Oturum süresi doldu, lütfen yeniden giriş yapın" },
          { status: 401 }
        );
      }
      return NextResponse.json({ error: msg }, { status: 400 });
    }
  }

  // 2) Multipart form upload (posters, small images, and local dev fallback)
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

    if (blobToken) {
      const blob = await put(`03ajans/uploads/${safeName}`, file, {
        access: "public",
        token: blobToken,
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