"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Play,
  Search,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import type { PortfolioMediaItem, PortfolioTopic } from "@/lib/types";

type FilterKind = "all" | "video" | "image";

function formatDuration(sec: number | null): string {
  if (!sec || !Number.isFinite(sec)) return "";
  const m = Math.floor(sec / 60);
  const s = Math.round(sec % 60);
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function getAspectClass(ratio: string): string {
  switch (ratio) {
    case "9:16":
      return "aspect-[9/16]";
    case "16:9":
      return "aspect-video";
    case "1:1":
      return "aspect-square";
    default:
      return "aspect-[4/5]";
  }
}

function FramelessMediaPlate({
  item,
  index,
  onOpen,
}: {
  item: PortfolioMediaItem;
  index: number;
  onOpen: () => void;
}) {
  const [hovered, setHovered] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (hovered) {
      v.play().catch(() => {});
    } else {
      v.pause();
      v.currentTime = 0;
    }
  }, [hovered]);

  const aspectClass = getAspectClass(item.aspectRatio);
  const isWide = item.aspectRatio === "16:9";

  return (
    <button
      type="button"
      onClick={onOpen}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#cc1d1d]"
    >
      <div className={`relative w-full ${aspectClass} overflow-hidden bg-[#101014]`}>
        {item.mediaType === "video" ? (
          <>
            {item.posterUrl ? (
              <Image
                src={item.posterUrl}
                alt={item.title}
                fill
                quality={92}
                sizes={
                  isWide
                    ? "(max-width: 768px) 100vw, 480px"
                    : "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 260px"
                }
                className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
            ) : (
              <div className="w-full h-full bg-[#131318]" />
            )}
            {hovered ? (
              <video
                ref={videoRef}
                src={item.url}
                muted
                loop
                playsInline
                preload="auto"
                className="absolute inset-0 w-full h-full object-cover"
              />
            ) : null}
          </>
        ) : (
          <Image
            src={item.url}
            alt={item.title}
            fill
            quality={95}
            sizes={
              isWide
                ? "(max-width: 768px) 100vw, 560px"
                : "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 360px"
            }
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-[#070709]/80 via-transparent to-transparent opacity-70 group-hover:opacity-40 transition-opacity duration-300" />

        {item.mediaType === "video" ? (
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono text-white">
            <span className="inline-flex items-center gap-1.5">
              <Play className="w-3 h-3 fill-[#cc1d1d] text-[#cc1d1d]" />
              <span>{formatDuration(item.durationSec) || "İzle"}</span>
            </span>
            <span className="opacity-70">{item.qualityLabel}</span>
          </div>
        ) : (
          <span className="absolute bottom-3 right-3 font-mono text-[10px] text-white/75 opacity-0 group-hover:opacity-100 transition-opacity">
            {String(index + 1).padStart(2, "0")} · Büyüt
          </span>
        )}
      </div>

      <div className="pt-2.5 flex items-baseline justify-between gap-2">
        <p className="text-xs font-medium text-[#d4d4d8] group-hover:text-white transition-colors truncate">
          {item.title}
        </p>
      </div>
    </button>
  );
}

export function PortfolioExperience({ topics }: { topics: PortfolioTopic[] }) {
  const [filter, setFilter] = useState<FilterKind>("all");
  const [query, setQuery] = useState("");
  const [expandedTopics, setExpandedTopics] = useState<Record<string, boolean>>({});
  const [lightbox, setLightbox] = useState<{ topic: PortfolioTopic; index: number } | null>(null);
  const [muted, setMuted] = useState(false);

  const filteredTopics = useMemo(() => {
    const q = query.trim().toLowerCase();
    return topics.filter((t) => {
      const hasVideo = t.media.some((m) => m.mediaType === "video");
      const hasImage = t.media.some((m) => m.mediaType === "image");
      if (filter === "video" && !hasVideo) return false;
      if (filter === "image" && !hasImage) return false;
      if (!q) return true;
      return (
        t.title.toLowerCase().includes(q) ||
        t.sector.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.media.some((m) => m.title.toLowerCase().includes(q))
      );
    });
  }, [topics, filter, query]);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") {
        setLightbox((prev) =>
          prev ? { ...prev, index: (prev.index + 1) % prev.topic.media.length } : null
        );
      }
      if (e.key === "ArrowLeft") {
        setLightbox((prev) =>
          prev
            ? {
                ...prev,
                index: (prev.index - 1 + prev.topic.media.length) % prev.topic.media.length,
              }
            : null
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  const activeMedia = lightbox ? lightbox.topic.media[lightbox.index] : null;

  return (
    <div className="space-y-16">
      {/* Minimal Frameless Filter & Search Bar */}
      <div className="sticky top-20 z-30 bg-[#070709]/92 backdrop-blur-md border-b border-white/10 -mx-6 sm:-mx-10 px-6 sm:px-10 py-4">
        <div className="max-w-[1520px] mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-6 overflow-x-auto">
            {(
              [
                { id: "all", label: `Tümü (${topics.length})` },
                {
                  id: "video",
                  label: `Video & Reels (${topics.filter((t) => t.media.some((m) => m.mediaType === "video")).length})`,
                },
                {
                  id: "image",
                  label: `Tasarım & Kimlik (${topics.filter((t) => t.media.some((m) => m.mediaType === "image")).length})`,
                },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`relative pb-1.5 text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    active ? "text-[#f4f3ef]" : "text-[#9898a0] hover:text-white"
                  }`}
                >
                  {tab.label}
                  {active ? (
                    <span className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#cc1d1d]" />
                  ) : null}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72 border-b border-white/15 focus-within:border-white/50 transition-colors">
            <Search className="w-4 h-4 text-[#6c6c75] absolute left-0 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Marka veya sektör ara"
              className="w-full h-9 pl-7 pr-2 bg-transparent text-sm text-[#f4f3ef] placeholder:text-[#6c6c75] focus:outline-none"
            />
          </div>
        </div>

        <div className="max-w-[1520px] mx-auto mt-3 pt-2.5 border-t border-white/6 flex items-center gap-5 overflow-x-auto">
          {filteredTopics.map((t, idx) => (
            <a
              key={t.id}
              href={`#${t.slug}`}
              className="shrink-0 text-xs font-mono text-[#9898a0] hover:text-white transition-colors"
            >
              <span className="text-[#cc1d1d]/80 mr-1.5">{String(idx + 1).padStart(2, "0")}</span>
              {t.title}
            </a>
          ))}
        </div>
      </div>

      {/* Full-Width Frameless Editorial Brand Chapters */}
      {filteredTopics.length === 0 ? (
        <div className="py-20 text-center space-y-2">
          <p className="font-display text-2xl">Sonuç bulunamadı</p>
          <p className="text-sm text-[#a1a1aa]">Farklı bir filtre veya marka adı deneyin.</p>
        </div>
      ) : (
        <div className="space-y-28">
          {filteredTopics.map((topic, tIdx) => {
            const visibleMediaAll =
              filter === "video"
                ? topic.media.filter((m) => m.mediaType === "video")
                : filter === "image"
                ? topic.media.filter((m) => m.mediaType === "image")
                : topic.media;

            const isVideoTopic =
              visibleMediaAll.length > 0 && visibleMediaAll[0].mediaType === "video";
            const isWideTopic =
              visibleMediaAll.length > 0 && visibleMediaAll[0].aspectRatio === "16:9";

            const isExpanded = Boolean(expandedTopics[topic.id]);
            const limit = isVideoTopic ? 6 : 8;
            const visibleMedia = isExpanded ? visibleMediaAll : visibleMediaAll.slice(0, limit);
            const hasMore = visibleMediaAll.length > limit;

            const links = [
              topic.websiteUrl ? { label: "Web Sitesi", href: topic.websiteUrl } : null,
              topic.instagramUrl ? { label: "Instagram", href: topic.instagramUrl } : null,
              topic.youtubeUrl ? { label: "YouTube", href: topic.youtubeUrl } : null,
              topic.linkedinUrl ? { label: "LinkedIn", href: topic.linkedinUrl } : null,
              topic.otherSocialUrl ? { label: "Bağlantı", href: topic.otherSocialUrl } : null,
            ].filter(Boolean) as { label: string; href: string }[];

            const gridCols = isWideTopic
              ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
              : isVideoTopic
              ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4"
              : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5";

            return (
              <article
                key={topic.id}
                id={topic.slug}
                className="cv-auto scroll-mt-48 pt-10 border-t border-white/10 space-y-10"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
                  <div className="lg:col-span-7 space-y-3">
                    <div className="flex items-center gap-3 font-mono text-xs text-[#a1a1aa] tabular-nums">
                      <span className="text-[#cc1d1d]">{String(tIdx + 1).padStart(2, "0")}</span>
                      <span className="w-6 h-px bg-white/20" />
                      <span>{topic.sector}</span>
                      <span>·</span>
                      <span>{visibleMediaAll.length} Çalışma</span>
                    </div>
                    <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#f4f3ef]">
                      {topic.title}
                    </h2>
                  </div>

                  <div className="lg:col-span-5 space-y-4 lg:text-right">
                    {topic.description ? (
                      <p className="text-sm sm:text-[15px] text-[#a1a1aa] leading-relaxed lg:ml-auto max-w-xl">
                        {topic.description}
                      </p>
                    ) : null}

                    {links.length > 0 ? (
                      <div className="flex flex-wrap lg:justify-end gap-5 pt-1">
                        {links.map((lnk) => (
                          <a
                            key={lnk.label}
                            href={lnk.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-mono text-[#f4f3ef] border-b border-white/25 pb-0.5 hover:border-[#cc1d1d] transition-colors"
                          >
                            <span>{lnk.label}</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        ))}
                      </div>
                    ) : null}
                  </div>
                </div>

                <div className={`grid ${gridCols}`}>
                  {visibleMedia.map((item, idx) => {
                    const realIdx = topic.media.findIndex((m) => m.id === item.id);
                    return (
                      <FramelessMediaPlate
                        key={item.id}
                        item={item}
                        index={idx}
                        onOpen={() => setLightbox({ topic, index: realIdx >= 0 ? realIdx : 0 })}
                      />
                    );
                  })}
                </div>

                {hasMore ? (
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedTopics((prev) => ({ ...prev, [topic.id]: !isExpanded }))
                      }
                      className="text-xs font-mono text-[#f4f3ef] border-b border-white/30 pb-1 hover:border-[#cc1d1d] transition-colors cursor-pointer"
                    >
                      {isExpanded
                        ? "Daha Az Göster"
                        : `Tüm ${visibleMediaAll.length} Çalışmayı Göster (+${visibleMediaAll.length - limit})`}
                    </button>
                  </div>
                ) : null}
              </article>
            );
          })}
        </div>
      )}

      {/* Fullscreen Cinema & Reels Lightbox */}
      {lightbox && activeMedia ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeMedia.title}
          className="fixed inset-0 z-50 bg-[#050507]/96 backdrop-blur-md flex flex-col"
        >
          <div className="flex items-center justify-between px-6 sm:px-10 h-16 border-b border-white/10 shrink-0">
            <div className="flex items-center gap-4 min-w-0">
              <span className="font-mono text-xs text-[#cc1d1d] tabular-nums">
                {String(lightbox.index + 1).padStart(2, "0")} /{" "}
                {String(lightbox.topic.media.length).padStart(2, "0")}
              </span>
              <span className="text-sm font-medium text-[#f4f3ef] truncate">
                {lightbox.topic.title} — {activeMedia.title}
              </span>
              <span className="hidden sm:inline font-mono text-[11px] text-[#9898a0]">
                {activeMedia.qualityLabel}
              </span>
            </div>

            <div className="flex items-center gap-3">
              {activeMedia.mediaType === "video" ? (
                <button
                  type="button"
                  onClick={() => setMuted((m) => !m)}
                  aria-label={muted ? "Sesi aç" : "Sesi kapat"}
                  className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-[#f4f3ef] hover:border-white/40 cursor-pointer"
                >
                  {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>
              ) : null}
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Kapat"
                className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-[#f4f3ef] hover:border-white/40 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex-1 relative flex items-center justify-center p-4 sm:p-8 min-h-0">
            {lightbox.topic.media.length > 1 ? (
              <button
                type="button"
                onClick={() =>
                  setLightbox((prev) =>
                    prev
                      ? {
                          ...prev,
                          index:
                            (prev.index - 1 + prev.topic.media.length) %
                            prev.topic.media.length,
                        }
                      : null
                  )
                }
                aria-label="Önceki medya"
                className="absolute left-4 sm:left-8 z-10 w-11 h-11 rounded-full bg-[#0f0f13]/90 border border-white/15 flex items-center justify-center text-white hover:border-white/40 cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            ) : null}

            <div className="relative max-h-full max-w-5xl w-full h-full flex items-center justify-center">
              {activeMedia.mediaType === "video" ? (
                <video
                  key={activeMedia.id}
                  src={activeMedia.url}
                  poster={activeMedia.posterUrl ?? undefined}
                  controls
                  autoPlay
                  muted={muted}
                  playsInline
                  className="max-h-[80vh] max-w-full bg-black shadow-2xl"
                />
              ) : (
                <img
                  key={activeMedia.id}
                  src={activeMedia.url}
                  alt={activeMedia.title}
                  className="max-h-[80vh] max-w-full object-contain bg-black shadow-2xl"
                />
              )}
            </div>

            {lightbox.topic.media.length > 1 ? (
              <button
                type="button"
                onClick={() =>
                  setLightbox((prev) =>
                    prev ? { ...prev, index: (prev.index + 1) % prev.topic.media.length } : null
                  )
                }
                aria-label="Sonraki medya"
                className="absolute right-4 sm:right-8 z-10 w-11 h-11 rounded-full bg-[#0f0f13]/90 border border-white/15 flex items-center justify-center text-white hover:border-white/40 cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            ) : null}
          </div>

          {activeMedia.caption ? (
            <div className="px-6 pb-5 text-center text-xs text-[#a1a1aa]">
              {activeMedia.caption}
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}