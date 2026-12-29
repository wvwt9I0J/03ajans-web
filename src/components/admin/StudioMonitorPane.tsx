"use client";

import { useEffect, useRef, useState } from "react";
import {
  Camera,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Trash2,
  Upload,
  Volume2,
  VolumeX,
} from "lucide-react";
import type { PortfolioMediaItem, PortfolioTopic } from "@/lib/types";
import { captureVideoFrameBlob, formatSmpte } from "./media-upload-client";

interface StudioMonitorPaneProps {
  topic: PortfolioTopic | null;
  media: PortfolioMediaItem | null;
  qualityLabel: string;
  saving: boolean;
  uploading?: boolean;
  onTriggerUpload: () => void;
  onError?: (msg: string) => void;
  onCapturePoster: (posterBlob: Blob) => Promise<void>;
  onSetTopicCover: () => Promise<void>;
  onRequestDeleteMedia: (media: PortfolioMediaItem) => void;
}

export function StudioMonitorPane({
  topic,
  media,
  qualityLabel,
  saving,
  uploading = false,
  onTriggerUpload,
  onError,
  onCapturePoster,
  onSetTopicCover,
  onRequestDeleteMedia,
}: StudioMonitorPaneProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [showGuides, setShowGuides] = useState(true);

  useEffect(() => {
    setPlaying(false);
    setCurrentTime(0);
    setDuration(media?.durationSec ?? 0);
  }, [media]);

  function togglePlay() {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  }

  function stepSeconds(delta: number) {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = Math.max(0, Math.min(v.duration || 0, v.currentTime + delta));
  }

  async function handleGrabFrame() {
    if (!videoRef.current) return;
    const blob = await captureVideoFrameBlob(videoRef.current);
    if (!blob) {
      onError?.("Video karesi yakalanamadı (video yüklendikten sonra tekrar deneyin)");
      return;
    }
    await onCapturePoster(blob);
  }

  return (
    <section className="lg:col-span-6 bg-[#070709] flex flex-col min-h-0">
      <div className="h-10 px-4 border-b border-white/10 flex items-center justify-between text-[11px] font-mono text-[#9898a0]">
        <div className="flex items-center gap-2 truncate">
          <span className="text-[#f4f3ef] truncate">{topic?.title ?? "Konu seçin"}</span>
          {media ? (
            <>
              <span>/</span>
              <span className="truncate text-[#a1a1aa]">{media.title}</span>
            </>
          ) : null}
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {media ? (
            <span className="px-2 py-0.5 rounded bg-white/8 text-[#f4f3ef]">{qualityLabel}</span>
          ) : null}
          <button
            type="button"
            onClick={() => setShowGuides((g) => !g)}
            className={`px-2 py-0.5 rounded border text-[10px] cursor-pointer ${
              showGuides ? "border-[#cc1d1d]/60 text-[#f4f3ef]" : "border-white/10 text-[#6c6c75]"
            }`}
          >
            GUIDES
          </button>
        </div>
      </div>

      <div className="flex-1 relative flex items-center justify-center p-4 min-h-0 overflow-hidden bg-[radial-gradient(#1b1b22_1px,transparent_1px)] [background-size:20px_20px]">
        {media ? (
          <div className="relative max-h-full max-w-full flex items-center justify-center">
            {media.mediaType === "video" ? (
              <video
                key={media.id}
                ref={videoRef}
                src={media.url}
                poster={media.posterUrl ?? undefined}
                crossOrigin="anonymous"
                muted={muted}
                playsInline
                onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
                onEnded={() => setPlaying(false)}
                onClick={togglePlay}
                className="max-h-[46vh] max-w-full rounded-lg border border-white/15 bg-black shadow-2xl cursor-pointer"
              />
            ) : (
              <img
                key={media.id}
                src={media.url}
                alt={media.title}
                className="max-h-[46vh] max-w-full object-contain rounded-lg border border-white/15 bg-black shadow-2xl"
              />
            )}
            {showGuides ? (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 border border-dashed border-white/20 rounded"
              />
            ) : null}
          </div>
        ) : (
          <div className="text-center space-y-3 p-8 rounded-xl border border-dashed border-white/15 bg-[#0d0d11]/80">
            <Upload className="w-7 h-7 text-[#9898a0] mx-auto" strokeWidth={1.5} />
            <p className="text-sm font-medium">Bu konuda henüz medya yok</p>
            <p className="text-xs text-[#9898a0]">
              Aşağıdaki timeline alanından 4K video veya yüksek çözünürlüklü görsel yükleyin.
            </p>
            <button
              type="button"
              disabled={uploading}
              onClick={onTriggerUpload}
              className="h-9 px-4 rounded-lg bg-[#f4f3ef] text-[#070709] text-xs font-medium disabled:opacity-50 cursor-pointer"
            >
              Video / Görsel Yükle
            </button>
          </div>
        )}
      </div>

      <div className="border-t border-white/10 bg-[#0d0d11] px-4 py-2.5 space-y-2">
        {media?.mediaType === "video" ? (
          <>
            <input
              type="range"
              min={0}
              max={duration || 1}
              step={0.05}
              value={currentTime}
              onChange={(e) => {
                const val = Number.parseFloat(e.target.value);
                setCurrentTime(val);
                if (videoRef.current) videoRef.current.currentTime = val;
              }}
              aria-label="Video zaman çizelgesi"
              className="w-full accent-[#cc1d1d] h-1.5 cursor-pointer"
            />
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[11px] text-[#f4f3ef] tabular-nums">
                {formatSmpte(currentTime)}{" "}
                <span className="text-[#6c6c75]">/ {formatSmpte(duration)}</span>
              </span>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => stepSeconds(-1)}
                  aria-label="1 saniye geri"
                  className="w-8 h-8 rounded bg-white/[0.05] hover:bg-white/12 flex items-center justify-center cursor-pointer"
                >
                  <SkipBack className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={playing ? "Duraklat" : "Oynat"}
                  className="w-9 h-8 rounded bg-[#f4f3ef] text-[#070709] hover:bg-white flex items-center justify-center cursor-pointer"
                >
                  {playing ? (
                    <Pause className="w-4 h-4 fill-current" />
                  ) : (
                    <Play className="w-4 h-4 fill-current ml-0.5" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => stepSeconds(1)}
                  aria-label="1 saniye ileri"
                  className="w-8 h-8 rounded bg-white/[0.05] hover:bg-white/12 flex items-center justify-center cursor-pointer"
                >
                  <SkipForward className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setMuted((m) => !m)}
                  aria-label={muted ? "Sesi aç" : "Sesi kapat"}
                  className="w-8 h-8 rounded bg-white/[0.05] hover:bg-white/12 flex items-center justify-center cursor-pointer"
                >
                  {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleGrabFrame}
                  disabled={saving}
                  className="h-8 px-2.5 rounded border border-white/14 bg-white/[0.04] hover:bg-white/10 text-[11px] inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Camera className="w-3.5 h-3.5 text-[#cc1d1d]" />
                  <span>Kareyi Kapak Yap</span>
                </button>
                <button
                  type="button"
                  onClick={() => onRequestDeleteMedia(media)}
                  disabled={saving}
                  className="h-8 px-2.5 rounded border border-red-500/40 bg-red-500/10 hover:bg-red-500/20 text-[11px] text-[#fca5a5] inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Videoyu Sil</span>
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex items-center justify-between text-xs text-[#9898a0] h-8 gap-2">
            <span className="font-mono">
              {media ? `${media.width ?? "-"}×${media.height ?? "-"} · ${media.aspectRatio}` : "Hazır"}
            </span>
            {media ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onSetTopicCover}
                  className="h-7 px-2.5 rounded border border-white/14 text-[11px] text-[#f4f3ef] hover:bg-white/10 cursor-pointer"
                >
                  Konu Kapağı Yap
                </button>
                <button
                  type="button"
                  onClick={() => onRequestDeleteMedia(media)}
                  disabled={saving}
                  className="h-7 px-2.5 rounded border border-red-500/40 bg-red-500/10 hover:bg-red-500/20 text-[11px] text-[#fca5a5] inline-flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Görseli Sil</span>
                </button>
              </div>
            ) : null}
          </div>
        )}
      </div>
    </section>
  );
}