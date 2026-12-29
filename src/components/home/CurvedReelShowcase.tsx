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
 * Zero card collision/overlap, perpetual turntable orbit, pointer drag inertia,
 * scroll-reactive boost, custom editorial cursor integration, and infinite Prev/Next navigation.
 */
export function CurvedReelShowcase({ topics }: CurvedReelShowcaseProps) {
  const items = topics.slice(0, Math.min(10, Math.max(topics.length, 1)));
  const count = items.length;

  const cardRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const orbitRef = useRef(0);
  const velocityRef = useRef(0);
  const pausedRef = useRef(false);
  const draggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragMovedRef = useRef(false);
  const lastScrollYRef = useRef(0);
  const [activeBrand, setActiveBrand] = useState(items[0]?.title ?? "");
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (count === 0) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    lastScrollYRef.current = window.scrollY;

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (!prefersReduced && !pausedRef.current && !draggingRef.current) {
        orbitRef.current += dt * 0.22;
      }

      orbitRef.current += velocityRef.current * dt * 60;
      velocityRef.current *= 0.9;
      if (Math.abs(velocityRef.current) < 0.0001) velocityRef.current = 0;

      const wrapped = ((orbitRef.current % count) + count) % count;

      const vw = window.innerWidth;
      const cardGapPx = vw < 640 ? 276 : vw < 1024 ? 310 : 344;

      let closestIdx = 0;
      let closestAbs = Infinity;

      for (let i = 0; i < count; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;

        let diff = i - wrapped;
        while (diff > count / 2) diff -= count;
        while (diff < -count / 2) diff += count;

        const absDiff = Math.abs(diff);
        if (absDiff < closestAbs) {
          closestAbs = absDiff;
          closestIdx = i;
        }

        const x = diff * cardGapPx;
        const curveZ = -Math.pow(absDiff, 1.55) * 112;
        const rotateY = -diff * 15.5;
        const scale = Math.max(0.75, 1 - absDiff * 0.068);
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
      setActiveIndex((prev) => (prev === closestIdx ? prev : closestIdx));

      rafId = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      const y = window.scrollY;
      const dy = y - lastScrollYRef.current;
      lastScrollYRef.current = y;
      if (!prefersReduced) {
        velocityRef.current += Math.max(-0.04, Math.min(0.04, dy * 0.0005));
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
    velocityRef.current += delta * 0.115;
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
    orbitRef.current -= dx * 0.0036;
    velocityRef.current = -dx * 0.0021;
  }

  function onPointerUp() {
    draggingRef.current = false;
  }

  return (
    <section className="relative py-28 sm:py-36 bg-[#060608] text-[#f4f2ec] overflow-hidden">
      <div className="max-w-[1520px] mx-auto px-6 sm:px-10 flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
        <div className="space-y-4" data-reveal-up>
          <p className="flex items-center gap-3 text-[11px] tracking-[0.24em] uppercase text-[#a8a6a0]">
            <span className="w-2 h-2 rounded-full bg-[#cc1d1d]" />
            <span>Sonsuz Marka Galerisi</span>
          </p>
          <h2 className="font-display text-4xl sm:text-6xl font-bold tracking-[-0.03em] leading-[0.98] text-[#f4f2ec]">
            Markanızın{" "}
            <span className="font-serif italic font-normal tracking-[-0.01em] text-[1.12em]">
              görsel hikâyesi
            </span>
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <div className="hidden sm:flex items-baseline gap-2.5 pr-3">
            <span className="font-serif italic text-lg text-[#cc1d1d]">
              {String(activeIndex + 1).padStart(2, "0")}
            </span>
            <span className="text-xs text-[#6f6d68]">/</span>
            <span className="font-serif italic text-lg text-[#f4f2ec]/85">{activeBrand}</span>
          </div>

          <button
            type="button"
            onClick={() => stepShowroom(-1)}
            aria-label="Önceki marka"
            data-magnetic="0.2"
            className="w-11 h-11 rounded-full border border-white/15 flex items-center justify-center text-[#f4f2ec] hover:border-[#cc1d1d] hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
          </button>
          <button
            type="button"
            onClick={() => stepShowroom(1)}
            aria-label="Sonraki marka"
            data-magnetic="0.2"
            className="w-11 h-11 rounded-full border border-white/15 flex items-center justify-center text-[#f4f2ec] hover:border-[#cc1d1d] hover:text-white transition-colors cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
          </button>

          <Link
            href="/portfolyo"
            data-magnetic="0.2"
            data-cursor-label="Aç"
            className="editorial-link text-xs tracking-[0.18em] uppercase text-[#f4f2ec] ml-2"
          >
            <span>Tüm Portfolyo</span>
            <ArrowUpRight className="w-4 h-4" strokeWidth={1.6} />
          </Link>
        </div>
      </div>

      {/* Infinite 360° Curved Showroom Stage */}
      <div
        data-cursor-label="Sürükle"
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
        className="relative w-full h-[450px] sm:h-[490px] flex items-center justify-center select-none cursor-grab active:cursor-grabbing"
        style={{ perspective: "1650px", transformStyle: "preserve-3d" }}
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
              data-cursor-label="İzle"
              draggable={false}
              onClick={(e) => {
                if (dragMovedRef.current) {
                  e.preventDefault();
                }
              }}
              className="group absolute w-[250px] sm:w-[286px] h-[375px] sm:h-[430px] overflow-hidden bg-[#0e0e12] shadow-[0_30px_80px_rgba(0,0,0,0.82)] will-change-transform"
              style={{ backfaceVisibility: "hidden" }}
            >
              <Image
                src={cover}
                alt={topic.title}
                fill
                sizes="300px"
                draggable={false}
                className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.06]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#060608] via-[#060608]/20 to-transparent" />

              <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-white/85">
                <span className="font-serif italic text-base">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                {videoCount > 0 ? (
                  <span className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.14em] uppercase">
                    <Film className="w-3 h-3 text-[#cc1d1d]" />
                    {videoCount} Film
                  </span>
                ) : null}
              </div>

              <div className="absolute inset-x-0 bottom-0 p-5 space-y-1">
                <p className="font-serif italic text-sm text-[#c8c6bf] truncate">
                  {topic.sector}
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[#f4f2ec]">
                  {topic.title}
                </h3>
              </div>
            </Link>
          );
        })}
      </div>

      <p className="text-center font-serif italic text-sm text-[#6f6d68] mt-4">
        Sürükleyerek veya oklarla galeriyi çevirin
      </p>
    </section>
  );
}