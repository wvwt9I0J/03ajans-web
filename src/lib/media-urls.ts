import manifestRaw from "@/data/media-manifest.json";
import blobUrlsRaw from "@/data/blob-urls.json";

export interface ManifestImage {
  id: string;
  group: string;
  originalName: string;
  publicPath: string;
  width: number;
  height: number;
  originalBytes: number;
  optimizedBytes: number;
  savedPercent: number;
  lossless: boolean;
  blurDataURL: string;
}

export interface ManifestVideo {
  id: string;
  group: string;
  originalName: string;
  localFile: string;
  posterPath: string;
  width: number;
  height: number;
  durationSec: number;
  bitrateBps: number;
  aspectRatio: string;
  qualityLabel: string;
  originalBytes: number;
  optimizedBytes: number;
  mode: string;
}

export interface MediaManifest {
  generatedAt: string;
  engine: string;
  workers: number;
  images: ManifestImage[];
  videos: ManifestVideo[];
  totalOriginalMB: number;
  totalOptimizedMB: number;
  imageSavedPercent: number;
}

export const mediaManifest = manifestRaw as MediaManifest;
const blobUrls = blobUrlsRaw as Record<string, string>;

const imageMap = new Map<string, ManifestImage>(
  mediaManifest.images.map((img) => [img.id, img])
);
const videoMap = new Map<string, ManifestVideo>(
  mediaManifest.videos.map((vid) => [vid.id, vid])
);

export function resolveVideoUrl(videoId: string): string {
  if (blobUrls[videoId]) {
    return blobUrls[videoId];
  }
  return `/api/media/video/${encodeURIComponent(videoId)}`;
}

export function getVideoMeta(videoId: string): (ManifestVideo & { url: string }) | null {
  const v = videoMap.get(videoId);
  if (!v) return null;
  return { ...v, url: resolveVideoUrl(v.id) };
}

export function getImageMeta(imageId: string): ManifestImage | null {
  return imageMap.get(imageId) ?? null;
}

export function getImagesByGroup(group: string): ManifestImage[] {
  return mediaManifest.images.filter((i) => i.group === group);
}

export function getVideosByGroup(group: string): (ManifestVideo & { url: string })[] {
  return mediaManifest.videos
    .filter((v) => v.group === group)
    .map((v) => ({ ...v, url: resolveVideoUrl(v.id) }));
}