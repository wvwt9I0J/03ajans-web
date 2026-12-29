"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  List,
  Play,
  Search,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import type { PortfolioMediaItem, PortfolioTopic } from "@/lib/types";

type FilterKind = "all" | "video" | "image";
type ViewMode = "exhibition" | "index";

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
      data-cursor-label={item.mediaType === "video" ? "İzle" : "Büyüt"}
      className="group relative w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#cc1d1d]"
    >
      <div className={`relative w-full ${aspectClass} overflow-hidden bg-[#0e0e12]`}>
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
                className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.05]"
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
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
          />
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-[#060608]/80 via-transparent to-transparent opacity-65 group-hover:opacity-25 transition-opacity duration-300" />

        {item.mediaType === "video" ? (
          <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between text-xs text-white">
            <span className="inline-flex items-center gap-1.5">
              <Play className="w-3 h-3 fill-[#cc1d1d] text-[#cc1d1d]" />
              <span className="font-serif italic text-sm">
                {formatDuration(item.durationSec) || "İzle"}
              </span>
            </span>
            <span className="text-[10px] tracking-[0.16em] uppercase opacity-75">
              {item.qualityLabel}
            </span>
          </div>
        ) : (
          <span className="absolute bottom-3.5 right-3.5 font-serif italic text-sm text-white/85 opacity-0 group-hover:opacity-100 transition-opacity">
            {String(index + 1).padStart(2, "0")} · İncele
          </span>
        )}
      </div>

      <div className="pt-3 flex items-baseline justify-between gap-2">
        <p className="text-xs sm:text-[13px] font-medium text-[#d4d2cc] group-hover:text-white transition-colors truncate">
          {item.title}
        </p>
      </div>
    </button>
  );
}

export function PortfolioExperience({ topics }: { topics: PortfolioTopic[] }) {
  const [filter, setFilter] = useState<FilterKind>("all");
  const [viewMode, setViewMode] = useState<ViewMode>("exhibition");
  const [query, setQuery] = useState("");
  const [expandedTopics, setExpandedTopics] = useState<Record<string, boolean>>({});
  const [lightbox, setLightbox] = useState<{ topic: PortfolioTopic; index: number } | null>(null);
  const [muted, setMuted] = useState(false);

  // Floating pointer-following preview plate for Awwwards-style Index View
  const [hoveredTopic, setHoveredTopic] = useState<PortfolioTopic | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const xToRef = useRef<((v: number) => void) | null>(null);
  const yToRef = useRef<((v: number) => void) | null>(null);

  useEffect(() => {
    const el = previewRef.current;
    if (!el) return;
    xToRef.current = gsap.quickTo(el, "x", { duration: 0.42, ease: "power3.out" });
    yToRef.current = gsap.quickTo(el, "y", { duration: 0.42, ease: "power3.out" });
  }, [viewMode]);

  function handleIndexPointerMove(e: React.PointerEvent) {
    xToRef.current?.(e.clientX + 28);
    yToRef.current?.(e.clientY - 160);
  }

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
    <div className="space-y-20">
      {/* Minimal Hairline Sticky Filter, View Mode Switcher & Brand Index Bar */}
      <div className="sticky top-20 z-30 bg-[#060608]/92 backdrop-blur-md border-y border-white/10 -mx-6 sm:-mx-10 px-6 sm:px-10 py-4">
        <div className="max-w-[1520px] mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-8 overflow-x-auto">
            {(
              [
                { id: "all", label: "Tümü", count: topics.length },
                {
                  id: "video",
                  label: "Video & Reels",
                  count: topics.filter((t) => t.media.some((m) => m.mediaType === "video")).length,
                },
                {
                  id: "image",
                  label: "Tasarım & Kimlik",
                  count: topics.filter((t) => t.media.some((m) => m.mediaType === "image")).length,
                },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`relative pb-1.5 text-xs tracking-[0.16em] uppercase whitespace-nowrap transition-colors cursor-pointer flex items-baseline gap-2 ${
                    active ? "text-[#f4f2ec]" : "text-[#8a8882] hover:text-white"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span className="font-serif italic text-sm text-[#cc1d1d]">{tab.count}</span>
                  {active ? (
                    <span className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#cc1d1d]" />
                  ) : null}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-6">
            <div className="relative flex-1 lg:w-64 border-b border-white/16 focus-within:border-[#cc1d1d] transition-colors">
              <Search className="w-4 h-4 text-[#6f6d68] absolute left-0 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Marka veya sektör ara"
                className="w-full h-9 pl-7 pr-2 bg-transparent text-sm text-[#f4f2ec] placeholder:text-[#6f6d68] focus:outline-none"
              />
            </div>

            {/* Exhibition vs Art-House Index View Toggle */}
            <div className="flex items-center gap-4 border-l border-white/12 pl-5 shrink-0">
              <button
                type="button"
                onClick={() => setViewMode("exhibition")}
                aria-pressed={viewMode === "exhibition"}
                className={`inline-flex items-center gap-1.5 text-[11px] tracking-[0.16em] uppercase transition-colors cursor-pointer ${
                  viewMode === "exhibition"
                    ? "text-[#f4f2ec]"
                    : "text-[#6f6d68] hover:text-[#d4d2cc]"
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Sergi</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("index")}
                aria-pressed={viewMode === "index"}
                className={`inline-flex items-center gap-1.5 text-[11px] tracking-[0.16em] uppercase transition-colors cursor-pointer ${
                  viewMode === "index"
                    ? "text-[#cc1d1d]"
                    : "text-[#6f6d68] hover:text-[#d4d2cc]"
                }`}
              >
                <List className="w-3.5 h-3.5" />
                <span>Dizin</span>
              </button>
            </div>
          </div>
        </div>

        {viewMode === "exhibition" ? (
          <div className="max-w-[1520px] mx-auto mt-3.5 pt-3 border-t border-white/[0.06] flex items-center gap-6 overflow-x-auto">
            {filteredTopics.map((t, idx) => (
              <a
                key={t.id}
                href={`#${t.slug}`}
                className="shrink-0 text-xs text-[#a8a6a0] hover:text-white transition-colors flex items-baseline gap-1.5"
              >
                <span className="font-serif italic text-sm text-[#cc1d1d]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span>{t.title}</span>
              </a>
            ))}
          </div>
        ) : null}
      </div>

      {/* Empty State */}
      {filteredTopics.length === 0 ? (
        <div className="py-24 text-center space-y-3">
          <p className="font-display text-3xl font-semibold">Sonuç bulunamadı</p>
          <p className="font-serif italic text-lg text-[#a8a6a0]">
            Farklı bir filtre veya marka adı deneyin.
          </p>
        </div>
      ) : viewMode === "index" ? (
        /* ART-HOUSE EDITORIAL INDEX VIEW WITH POINTER-FOLLOWING LIVE PREVIEW */
        <div
          onPointerMove={handleIndexPointerMove}
          onPointerLeave={() => setHoveredTopic(null)}
          className="relative border-t border-white/12 divide-y divide-white/12"
        >
          {filteredTopics.map((topic, tIdx) => {
            const videoCount = topic.media.filter((m) => m.mediaType === "video").length;
            const imageCount = topic.media.filter((m) => m.mediaType === "image").length;
            return (
              <button
                key={topic.id}
                type="button"
                onMouseEnter={() => setHoveredTopic(topic)}
                onFocus={() => setHoveredTopic(topic)}
                onClick={() => {
                  if (topic.media.length > 0) {
                    setLightbox({ topic, index: 0 });
                  }
                }}
                data-cursor-label={videoCount > 0 ? "İzle" : "Aç"}
                className="group w-full py-7 sm:py-9 text-left grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline hover:px-4 transition-all duration-300 cursor-pointer hover:bg-white/[0.025]"
              >
                <div className="md:col-span-6 flex items-baseline gap-5">
                  <span className="font-serif italic text-2xl sm:text-3xl text-[#cc1d1d] shrink-0">
                    {String(tIdx + 1).padStart(2, "0")}.
                  </span>
                  <span className="font-display text-2xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-[#f4f2ec] group-hover:text-white transition-colors">
                    {topic.title}
                  </span>
                </div>

                <div className="md:col-span-4 font-serif italic text-lg text-[#a8a6a0] group-hover:text-[#f4f2ec] transition-colors">
                  {topic.sector}
                </div>

                <div className="md:col-span-2 flex items-center justify-between md:justify-end gap-4 text-xs tracking-[0.16em] uppercase text-[#8a8882]">
                  <span>
                    {videoCount > 0 ? `${videoCount} Film` : `${imageCount} Tasarım`}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#cc1d1d] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </button>
            );
          })}

          {/* Pointer-Following Floating Exhibition Plate (desktop fine pointers only) */}
          <div
            ref={previewRef}
            aria-hidden="true"
            className={`hidden lg:block pointer-events-none fixed left-0 top-0 z-40 w-[260px] aspect-[4/5] overflow-hidden bg-[#0e0e12] shadow-[0_32px_80px_rgba(0,0,0,0.85)] transition-opacity duration-300 ${
              hoveredTopic?.coverUrl ? "opacity-100" : "opacity-0"
            }`}
          >
            {hoveredTopic?.coverUrl ? (
              <Image
                src={hoveredTopic.coverUrl}
                alt=""
                fill
                sizes="260px"
                className="object-cover object-top"
              />
            ) : null}
          </div>
        </div>
      ) : (
        /* MAGAZINE-COVER EXHIBITION CHAPTERS (100% DB-driven) */
        <div className="space-y-32">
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
              ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7"
              : isVideoTopic
              ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5"
              : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6";

            return (
              <article
                key={topic.id}
                id={topic.slug}
                className="cv-auto scroll-mt-48 pt-12 border-t border-white/12 space-y-12"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
                  <div className="lg:col-span-7 space-y-3">
                    <div className="flex items-baseline gap-4">
                      <span className="font-serif italic text-3xl sm:text-4xl text-[#cc1d1d]">
                        {String(tIdx + 1).padStart(2, "0")}.
                      </span>
                      <span className="font-serif italic text-lg sm:text-xl text-[#a8a6a0]">
                        {topic.sector}
                      </span>
                      <span className="text-[11px] tracking-[0.18em] uppercase text-[#6f6d68]">
                        {visibleMediaAll.length} Çalışma
                      </span>
                    </div>
                    <h2 className="font-display text-4xl sm:text-6xl font-bold tracking-[-0.03em] leading-[0.98] text-[#f4f2ec]">
                      {topic.title}
                    </h2>
                  </div>

                  <div className="lg:col-span-5 space-y-5 lg:text-right">
                    {topic.description ? (
                      <p className="text-sm sm:text-[15px] text-[#a8a6a0] leading-relaxed lg:ml-auto max-w-xl">
                        {topic.description}
                      </p>
                    ) : null}

                    {links.length > 0 ? (
                      <div className="flex flex-wrap lg:justify-end gap-6 pt-1">
                        {links.map((lnk) => (
                          <a
                            key={lnk.label}
                            href={lnk.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-cursor-label="Aç"
                            className="editorial-link text-xs tracking-[0.16em] uppercase text-[#f4f2ec]"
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
                      className="editorial-link text-xs tracking-[0.18em] uppercase text-[#f4f2ec] cursor-pointer"
                    >
                      <span>
                        {isExpanded
                          ? "Daha Az Göster"
                          : `Tüm ${visibleMediaAll.length} Çalışmayı Göster (+${visibleMediaAll.length - limit})`}
                      </span>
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
            <div className="flex items-baseline gap-4 min-w-0">
              <span className="font-serif italic text-lg text-[#cc1d1d]">
                {String(lightbox.index + 1).padStart(2, "0")} /{" "}
                {String(lightbox.topic.media.length).padStart(2, "0")}
              </span>
              <span className="font-display text-sm sm:text-base font-medium text-[#f4f2ec] truncate">
                {lightbox.topic.title} — {activeMedia.title}
              </span>
              <span className="hidden sm:inline text-[11px] tracking-[0.16em] uppercase text-[#8a8882]">
                {activeMedia.qualityLabel}
              </span>
            </div>

            <div className="flex items-center gap-3">
              {activeMedia.mediaType === "video" ? (
                <button
                  type="button"
                  onClick={() => setMuted((m) => !m)}
                  aria-label={muted ? "Sesi aç" : "Sesi kapat"}
                  className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-[#f4f2ec] hover:border-[#cc1d1d] cursor-pointer"
                >
                  {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>
              ) : null}
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Kapat"
                className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-[#f4f2ec] hover:border-[#cc1d1d] cursor-pointer"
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
                className="absolute left-4 sm:left-8 z-10 w-11 h-11 rounded-full bg-[#0c0c10]/90 border border-white/15 flex items-center justify-center text-white hover:border-[#cc1d1d] cursor-pointer"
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
                className="absolute right-4 sm:right-8 z-10 w-11 h-11 rounded-full bg-[#0c0c10]/90 border border-white/15 flex items-center justify-center text-white hover:border-[#cc1d1d] cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            ) : null}
          </div>

          {activeMedia.caption ? (
            <div className="px-6 pb-5 text-center font-serif italic text-sm text-[#a8a6a0]">
              {activeMedia.caption}
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}