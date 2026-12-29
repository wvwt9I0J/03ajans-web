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
  const canvas = document.createElement("canvas");
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), "image/webp", 0.9);
  });
}

export async function probeBrowserMediaFile(file: File): Promise<ProbedFileMeta> {
  const isVideo = file.type.startsWith("video/");
  const mediaType: MediaKind = isVideo ? "video" : "image";
  const objectUrl = URL.createObjectURL(file);

  try {
    if (isVideo) {
      return await new Promise<ProbedFileMeta>((resolve) => {
        const video = document.createElement("video");
        video.preload = "metadata";
        video.muted = true;
        video.playsInline = true;
        video.src = objectUrl;

        const finish = (posterBlob: Blob | null) => {
          const w = video.videoWidth || null;
          const h = video.videoHeight || null;
          resolve({
            mediaType: "video",
            width: w,
            height: h,
            durationSec: Number.isFinite(video.duration) ? Math.round(video.duration * 100) / 100 : null,
            aspectRatio: classifyAspect(w ?? 1080, h ?? 1920),
            qualityLabel: classifyQuality(w ?? 1080, h ?? 1920, "video"),
            posterBlob,
          });
        };

        video.onloadedmetadata = () => {
          video.currentTime = Math.min(0.6, (video.duration || 1) * 0.2);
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
      img.onload = () => {
        resolve({
          mediaType: "image",
          width: img.naturalWidth || null,
          height: img.naturalHeight || null,
          durationSec: null,
          aspectRatio: classifyAspect(img.naturalWidth, img.naturalHeight),
          qualityLabel: classifyQuality(img.naturalWidth, img.naturalHeight, "image"),
          posterBlob: null,
        });
      };
      img.onerror = () =>
        resolve({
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
  onProgress: (percent: number) => void
): Promise<string> {
  if (blobConfigured) {
    const cleanName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const result = await upload(`03ajans/uploads/${Date.now()}-${cleanName}`, file, {
      access: "public",
      handleUploadUrl: "/api/admin/upload",
      multipart: file.size > 15 * 1024 * 1024,
      onUploadProgress: ({ percentage }) => onProgress(Math.round(percentage)),
    });
    return result.url;
  }

  // Local dev fallback with live XHR upload progress
  return new Promise<string>((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("POST", "/api/admin/upload");
    xhr.upload.onprogress = (ev) => {
      if (ev.lengthComputable) {
        onProgress(Math.round((ev.loaded / ev.total) * 100));
      }
    };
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