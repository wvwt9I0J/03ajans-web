"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, Film } from "lucide-react";
import type { PortfolioTopic } from "@/lib/types";

interface CurvedReelShowcaseProps {
  topics: PortfolioTopic[];
}

/**
 * Infinite 360° Continuous Showroom Carousel.
 * Zero card collision/overlap, perpetual smooth turntable orbit, pointer drag inertia,
 * scroll-reactive boost, and infinite Prev/Next navigation.
 */
export function CurvedReelShowcase({ topics }: CurvedReelShowcaseProps) {
  // Ensure generous showroom ring of 8–10 brands with zero overlap
  const items = topics.slice(0, Math.min(10, Math.max(topics.length, 1)));
  const count = items.length;

  const cardRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const orbitRef = useRef(0); // continuous position in card units (wraps modulo count infinitely)
  const velocityRef = useRef(0);
  const pausedRef = useRef(false);
  const draggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragMovedRef = useRef(false);
  const lastScrollYRef = useRef(0);
  const [activeBrand, setActiveBrand] = useState(items[0]?.title ?? "");

  useEffect(() => {
    if (count === 0) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    lastScrollYRef.current = window.scrollY;

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      // Continuous showroom turntable motion (infinite loop, never stops!)
      if (!prefersReduced && !pausedRef.current && !draggingRef.current) {
        orbitRef.current += dt * 0.24;
      }

      // Apply drag/button/scroll inertia smoothly
      orbitRef.current += velocityRef.current * dt * 60;
      velocityRef.current *= 0.9;
      if (Math.abs(velocityRef.current) < 0.0001) velocityRef.current = 0;

      // Normalize orbit cleanly within [0, count)
      const wrapped = ((orbitRef.current % count) + count) % count;

      // Compute viewport-responsive spacing so cards NEVER overlap at any screen width
      const vw = window.innerWidth;
      const cardGapPx = vw < 640 ? 270 : vw < 1024 ? 300 : 328;

      let closestIdx = 0;
      let closestAbs = Infinity;

      for (let i = 0; i < count; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;

        // Shortest signed distance around the circular showroom ring [-count/2, +count/2]
        let diff = i - wrapped;
        while (diff > count / 2) diff -= count;
        while (diff < -count / 2) diff += count;

        const absDiff = Math.abs(diff);
        if (absDiff < closestAbs) {
          closestAbs = absDiff;
          closestIdx = i;
        }

        // Smooth cylindrical showroom arc with GUARANTEED horizontal separation (zero collision!)
        const x = diff * cardGapPx;
        const curveZ = -Math.pow(absDiff, 1.55) * 105;
        const rotateY = -diff * 15; // gentle concave showroom gallery angle
        const scale = Math.max(0.76, 1 - absDiff * 0.065);
        const visible = absDiff < 3.4;
        const opacity = visible ? Math.max(0, 1 - Math.max(0, absDiff - 1.9) * 0.65) : 0;
        const zIndex = Math.round(50 - absDiff * 10);

        el.style.transform = `translate3d(${x.toFixed(1)}px, 0, ${curveZ.toFixed(1)}px) rotateY(${rotateY.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(zIndex);
        el.style.pointerEvents = opacity > 0.25 ? "auto" : "none";
      }

      const nextTitle = items[closestIdx]?.title ?? "";
      setActiveBrand((prev) => (prev === nextTitle ? prev : nextTitle));

      rafId = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      const y = window.scrollY;
      const dy = y - lastScrollYRef.current;
      lastScrollYRef.current = y;
      if (!prefersReduced) {
        velocityRef.current += Math.max(-0.045, Math.min(0.045, dy * 0.00055));
      }
    };

    rafId = requestAnimationFrame(tick);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, [count, items]);

  function stepShowroom(delta: number) {
    velocityRef.current += delta * 0.11;
  }

  function onPointerDown(e: React.PointerEvent<HTMLDivElement>) {
    draggingRef.current = true;
    dragMovedRef.current = false;
    dragStartXRef.current = e.clientX;
  }

  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!draggingRef.current) return;
    const dx = e.clientX - dragStartXRef.current;
    if (Math.abs(dx) > 6) dragMovedRef.current = true;
    dragStartXRef.current = e.clientX;
    orbitRef.current -= dx * 0.0038;
    velocityRef.current = -dx * 0.0022;
  }

  function onPointerUp() {
    draggingRef.current = false;
  }

  return (
    <section className="relative py-24 sm:py-32 bg-[#070709] overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
        <div className="space-y-2.5">
          <p className="font-mono text-xs text-[#cc1d1d] tracking-[0.14em] tabular-nums">
            SHOWROOM · {String(count).padStart(2, "0")} MARKA · SONSUZ AKIŞ
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#f4f3ef]">
            Markanızın görsel hikâyesi
          </h2>
        </div>

        <div className="flex items-center gap-4">
          <span className="hidden sm:inline font-mono text-xs text-[#a1a1aa] mr-2">
            {activeBrand}
          </span>
          <button
            type="button"
            onClick={() => stepShowroom(-1)}
            aria-label="Önceki marka"
            className="w-11 h-11 rounded-full border border-white/15 flex items-center justify-center text-[#f4f3ef] hover:border-white/45 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
          </button>
          <button
            type="button"
            onClick={() => stepShowroom(1)}
            aria-label="Sonraki marka"
            className="w-11 h-11 rounded-full border border-white/15 flex items-center justify-center text-[#f4f3ef] hover:border-white/45 transition-colors cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
          </button>
          <Link
            href="/portfolyo"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#f4f3ef] border-b border-white/30 pb-1 hover:border-[#cc1d1d] transition-colors ml-2"
          >
            <span>Tüm Portfolyo</span>
            <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
          </Link>
        </div>
      </div>

      {/* Infinite 360° Curved Showroom Stage (Full-bleed width, ZERO overlap) */}
      <div
        onMouseEnter={() => {
          pausedRef.current = true;
        }}
        onMouseLeave={() => {
          pausedRef.current = false;
          draggingRef.current = false;
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className="relative w-full h-[430px] sm:h-[470px] flex items-center justify-center select-none cursor-grab active:cursor-grabbing"
        style={{ perspective: "1600px", transformStyle: "preserve-3d" }}
      >
        {items.map((topic, idx) => {
          const cover = topic.coverUrl ?? "/media/images/ajans-02.webp";
          const videoCount = topic.media.filter((m) => m.mediaType === "video").length;
          return (
            <Link
              key={topic.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              href={`/portfolyo#${topic.slug}`}
              draggable={false}
              onClick={(e) => {
                if (dragMovedRef.current) {
                  e.preventDefault();
                }
              }}
              className="group absolute w-[240px] sm:w-[272px] h-[360px] sm:h-[410px] overflow-hidden bg-[#101014] shadow-[0_24px_64px_rgba(0,0,0,0.75)] will-change-transform"
              style={{ backfaceVisibility: "hidden" }}
            >
              <Image
                src={cover}
                alt={topic.title}
                fill
                sizes="280px"
                draggable={false}
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-[#070709]/20 to-transparent" />

              <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between text-[11px] font-mono text-white/85">
                <span>{String(idx + 1).padStart(2, "0")}</span>
                {videoCount > 0 ? (
                  <span className="inline-flex items-center gap-1">
                    <Film className="w-3 h-3 text-[#cc1d1d]" />
                    {videoCount} Video
                  </span>
                ) : null}
              </div>

              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="text-[11px] text-[#a1a1aa] truncate">{topic.sector}</p>
                <h3 className="font-display text-xl font-medium text-[#f4f3ef] mt-1">
                  {topic.title}
                </h3>
              </div>
            </Link>
          );
        })}
      </div>

      <p className="text-center font-mono text-[11px] text-[#6c6c75] mt-2">
        SÜRÜKLEYEREK VEYA OKLARLA SHOWROOM’U ÇEVİRİN
      </p>
    </section>
  );
}