import { upload } from "@vercel/blob/client";
import type { MediaKind } from "@/lib/types";

export interface ProbedFileMeta {
  mediaType: MediaKind;
  width: number | null;
  height: number | null;
  durationSec: number | null;
  aspectRatio: string;
  qualityLabel: string;
  posterBlob: Blob | null;
}

const VIDEO_EXTENSIONS = /\.(mp4|mov|webm|m4v|mkv|avi|mpeg|mpg|ogv|3gp)$/i;

export function detectMediaKind(file: File): MediaKind {
  if (file.type.startsWith("video/")) return "video";
  if (file.type.startsWith("image/")) return "image";
  return VIDEO_EXTENSIONS.test(file.name) ? "video" : "image";
}

function classifyAspect(w: number, h: number): string {
  if (!w || !h) return "9:16";
  const r = w / h;
  if (r < 0.7) return "9:16";
  if (r < 0.95) return "4:5";
  if (r <= 1.15) return "1:1";
  return "16:9";
}

function classifyQuality(w: number, h: number, kind: MediaKind): string {
  const maxDim = Math.max(w, h);
  if (kind === "video") {
    if (maxDim >= 3840) return "4K Master";
    if (maxDim >= 2560) return "2K QHD";
    if (maxDim >= 1920) return "1080p Full HD";
    if (maxDim >= 1280) return "720p HD";
    return "Original Video";
  }
  if (maxDim >= 3840) return "4K Ultra High Res";
  if (maxDim >= 1920) return "Full HD+ Image";
  return "High Res Image";
}

export async function captureVideoFrameBlob(video: HTMLVideoElement): Promise<Blob | null> {
  if (!video.videoWidth || !video.videoHeight) return null;
  try {
    const canvas = document.createElement("canvas");
    // Cap poster canvas to 1440px max edge for instant WebP poster generation even from 4K/8K masters
    const scale = Math.min(1, 1440 / Math.max(video.videoWidth, video.videoHeight));
    canvas.width = Math.max(1, Math.round(video.videoWidth * scale));
    canvas.height = Math.max(1, Math.round(video.videoHeight * scale));
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    return await new Promise<Blob | null>((resolve) => {
      try {
        canvas.toBlob((blob) => resolve(blob), "image/webp", 0.88);
      } catch {
        resolve(null);
      }
    });
  } catch {
    return null;
  }
}

export async function probeBrowserMediaFile(file: File): Promise<ProbedFileMeta> {
  const mediaType = detectMediaKind(file);
  const objectUrl = URL.createObjectURL(file);

  try {
    if (mediaType === "video") {
      return await new Promise<ProbedFileMeta>((resolve) => {
        const video = document.createElement("video");
        video.preload = "metadata";
        video.muted = true;
        video.playsInline = true;
        video.src = objectUrl;

        let settled = false;
        const finish = (posterBlob: Blob | null) => {
          if (settled) return;
          settled = true;
          window.clearTimeout(timer);
          const w = video.videoWidth || null;
          const h = video.videoHeight || null;
          const dur =
            Number.isFinite(video.duration) && video.duration > 0
              ? Math.round(video.duration * 100) / 100
              : null;
          video.removeAttribute("src");
          video.load();
          resolve({
            mediaType: "video",
            width: w,
            height: h,
            durationSec: dur,
            aspectRatio: classifyAspect(w ?? 1080, h ?? 1920),
            qualityLabel: classifyQuality(w ?? 1920, h ?? 1080, "video"),
            posterBlob,
          });
        };

        // Never hang on HEVC/MOV/unindexed 4K videos: resolve cleanly within 4.5s max
        const timer = window.setTimeout(() => finish(null), 4500);

        video.onloadedmetadata = () => {
          const target = Number.isFinite(video.duration) && video.duration > 0
            ? Math.min(0.6, video.duration * 0.2)
            : 0.1;
          try {
            video.currentTime = target;
          } catch {
            finish(null);
          }
        };
        video.onseeked = async () => {
          const blob = await captureVideoFrameBlob(video);
          finish(blob);
        };
        video.onerror = () => finish(null);
      });
    }

    return await new Promise<ProbedFileMeta>((resolve) => {
      const img = new window.Image();
      let settled = false;
      const done = (meta: ProbedFileMeta) => {
        if (settled) return;
        settled = true;
        window.clearTimeout(timer);
        resolve(meta);
      };
      const timer = window.setTimeout(
        () =>
          done({
            mediaType: "image",
            width: null,
            height: null,
            durationSec: null,
            aspectRatio: "4:5",
            qualityLabel: "High Res Image",
            posterBlob: null,
          }),
        4000
      );
      img.onload = () =>
        done({
          mediaType: "image",
          width: img.naturalWidth || null,
          height: img.naturalHeight || null,
          durationSec: null,
          aspectRatio: classifyAspect(img.naturalWidth, img.naturalHeight),
          qualityLabel: classifyQuality(img.naturalWidth, img.naturalHeight, "image"),
          posterBlob: null,
        });
      img.onerror = () =>
        done({
          mediaType: "image",
          width: null,
          height: null,
          durationSec: null,
          aspectRatio: "4:5",
          qualityLabel: "High Res Image",
          posterBlob: null,
        });
      img.src = objectUrl;
    });
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

export async function uploadMediaFile(
  file: File,
  blobConfigured: boolean,
  onProgress: (percent: number) => void,
  abortSignal?: AbortSignal
): Promise<string> {
  if (blobConfigured) {
    const cleanName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_") || `media-${Date.now()}.mp4`;
    const contentType =
      file.type || (detectMediaKind(file) === "video" ? "video/mp4" : "application/octet-stream");
    try {
      const result = await upload(`03ajans/uploads/${Date.now()}-${cleanName}`, file, {
        access: "public",
        handleUploadUrl: "/api/admin/upload",
        contentType,
        multipart: file.size > 10 * 1024 * 1024,
        abortSignal,
        onUploadProgress: ({ percentage }) => onProgress(Math.round(percentage)),
      });
      return result.url;
    } catch (err) {
      if (abortSignal?.aborted) {
        throw new Error("Yükleme iptal edildi");
      }
      const raw = (err as Error)?.message || "";
      if (raw.includes("retrieve the client token")) {
        throw new Error("Yükleme yetkisi alınamadı (oturum süresi dolmuş olabilir, sayfayı yenileyip giriş yapın)");
      }
      throw new Error(raw || "Vercel Blob yükleme hatası");
    }
  }

  // Local dev fallback with live XHR upload progress & abort support
  return new Promise<string>((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("POST", "/api/admin/upload");
    if (abortSignal) {
      abortSignal.addEventListener("abort", () => xhr.abort(), { once: true });
    }
    xhr.upload.onprogress = (ev) => {
      if (ev.lengthComputable) {
        onProgress(Math.round((ev.loaded / ev.total) * 100));
      }
    };
    xhr.onabort = () => reject(new Error("Yükleme iptal edildi"));
    xhr.onload = () => {
      try {
        const data = JSON.parse(xhr.responseText);
        if (xhr.status >= 200 && xhr.status < 300 && data.url) {
          resolve(data.url);
        } else {
          reject(new Error(data.error ?? "Yükleme başarısız"));
        }
      } catch {
        reject(new Error("Sunucu yanıtı okunamadı"));
      }
    };
    xhr.onerror = () => reject(new Error("Ağ hatası"));
    const fd = new FormData();
    fd.append("file", file);
    xhr.send(fd);
  });
}

export function formatSmpte(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "00:00:00:00";
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);
  const frames = Math.floor((seconds - Math.floor(seconds)) * 24);
  return [hrs, mins, secs, frames].map((n) => String(n).padStart(2, "0")).join(":");
}