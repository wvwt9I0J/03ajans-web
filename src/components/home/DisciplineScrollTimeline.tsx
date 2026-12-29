"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

export interface DisciplineStep {
  id: string;
  number: string;
  title: string;
  summary: string;
  deliverables: string[];
  href: string;
  mediaType: "image" | "video";
  src: string;
  poster?: string;
}

/**
 * Frameless Full-Bleed Atmospheric Scroll Disciplines.
 * Zero borders, zero card frames, zero boxed monitor: full-screen ambient background media
 * crossfades behind open floating editorial typography as user scrolls.
 */
export function DisciplineScrollTimeline({ steps }: { steps: DisciplineStep[] }) {
  const itemRefs = useRef<(HTMLElement | null)[]>([]);
  const progressFillRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced && progressFillRef.current) {
      progressFillRef.current.style.transform = "scaleY(1)";
    }

    let rafId = 0;
    const measure = () => {
      rafId = 0;
      const first = itemRefs.current[0];
      const last = itemRefs.current[steps.length - 1];
      if (!first || !last) return;

      const anchor = window.innerHeight * 0.48;
      const startY = first.getBoundingClientRect().top + first.offsetHeight * 0.2;
      const endY = last.getBoundingClientRect().top + last.offsetHeight * 0.55;
      const progress = Math.min(1, Math.max(0, (anchor - startY) / Math.max(1, endY - startY)));

      if (!prefersReduced && progressFillRef.current) {
        progressFillRef.current.style.transform = `scaleY(${progress.toFixed(4)})`;
      }

      let current = 0;
      for (let i = 0; i < steps.length; i++) {
        const node = itemRefs.current[i];
        if (!node) continue;
        if (node.getBoundingClientRect().top <= anchor + 40) {
          current = i;
        }
      }
      setActiveIndex(current);
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [steps.length]);

  return (
    <section className="relative bg-[#070709] text-[#f4f3ef]">
      {/* Full-Bleed Sticky Background Media Canvas (ZERO frames, ZERO borders, 100% full screen) */}
      <div className="sticky top-0 h-screen w-full overflow-hidden z-0">
        {steps.map((step, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={step.id}
              aria-hidden={!isActive}
              className="absolute inset-0 w-full h-full transition-[opacity,transform] duration-700 ease-out"
              style={{
                opacity: isActive ? 1 : 0,
                transform: isActive ? "scale(1)" : "scale(1.06)",
              }}
            >
              {step.mediaType === "video" ? (
                isActive ? (
                  <video
                    src={step.src}
                    poster={step.poster}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover"
                  />
                ) : step.poster ? (
                  <Image
                    src={step.poster}
                    alt=""
                    fill
                    sizes="100vw"
                    className="object-cover"
                  />
                ) : null
              ) : (
                <Image
                  src={step.src}
                  alt={step.title}
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
              )}
            </div>
          );
        })}

        {/* Atmospheric editorial vignette so frameless foreground text reads effortlessly */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#070709]/92 via-[#070709]/68 to-[#070709]/30" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#070709]/70 via-transparent to-[#070709]/85" />
      </div>

      {/* Frameless Floating Editorial Chapters overlaid over the sticky background */}
      <div className="relative z-10 -mt-[100vh] max-w-[1440px] mx-auto px-6 sm:px-10">
        <div className="pt-28 pb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <p className="font-mono text-xs text-[#cc1d1d] tracking-[0.16em]">UZMANLIK ALANLARI</p>
            <h2 className="font-display text-4xl sm:text-6xl font-semibold tracking-[-0.03em]">
              Tek çatı altında 4 disiplin
            </h2>
          </div>
          <Link
            href="/hizmetler"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#f4f3ef] border-b border-white/35 pb-1 hover:border-[#cc1d1d] transition-colors self-start md:self-auto"
          >
            <span>Tüm Hizmetler</span>
            <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
          </Link>
        </div>

        <div className="relative pl-6 sm:pl-12 pb-28">
          {/* Minimal 1px scroll rail (zero boxes!) */}
          <div aria-hidden="true" className="absolute left-0 top-10 bottom-24 w-px bg-white/15" />
          <div
            ref={progressFillRef}
            aria-hidden="true"
            className="absolute left-0 top-10 bottom-24 w-[2px] bg-[#cc1d1d] origin-top will-change-transform"
            style={{ transform: "scaleY(0)" }}
          />

          <div className="space-y-8">
            {steps.map((step, idx) => {
              const isActive = idx === activeIndex;
              return (
                <article
                  key={step.id}
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`min-h-[68vh] flex flex-col justify-center max-w-2xl py-12 transition-opacity duration-500 ${
                    isActive ? "opacity-100" : "opacity-40 hover:opacity-75"
                  }`}
                >
                  <div className="flex items-center gap-4 font-mono text-xs tracking-[0.16em] text-[#d4d4d8] mb-5">
                    <span className={isActive ? "text-[#cc1d1d]" : "text-[#9898a0]"}>
                      {step.number}
                    </span>
                    <span className="w-10 h-px bg-white/25" />
                    <span>0{steps.length}</span>
                  </div>

                  <h3 className="font-display text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.03em] leading-[1.04] text-[#f4f3ef]">
                    {step.title}
                  </h3>

                  <p className="mt-6 text-base sm:text-lg text-[#e4e4e7]/85 leading-relaxed max-w-xl">
                    {step.summary}
                  </p>

                  {/* Clean inline middot list — zero pill boxes! */}
                  <p className="mt-6 font-mono text-xs text-[#a1a1aa] tracking-wide">
                    {step.deliverables.join("  ·  ")}
                  </p>

                  <div className="mt-8">
                    <Link
                      href={step.href}
                      className="inline-flex items-center gap-2 text-sm font-medium text-[#f4f3ef] border-b border-white/35 pb-1 hover:border-[#cc1d1d] transition-colors"
                    >
                      <span>Hizmet Detayı</span>
                      <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}