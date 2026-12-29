"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export interface DisciplineStep {
  id: string;
  number: string;
  titlePrimary: string;
  titleItalic: string;
  summary: string;
  deliverables: string[];
  href: string;
  mediaType: "image" | "video";
  src: string;
  poster?: string;
}

/**
 * Frameless Full-Bleed Cinema 4-Discipline Chapters.
 * Zero borders, zero boxes, zero developer mono: GSAP ScrollTrigger drives background
 * crossfade & crimson progress rail behind oversized sculptural editorial typography.
 */
export function DisciplineScrollTimeline({ steps }: { steps: DisciplineStep[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const itemRefs = useRef<(HTMLElement | null)[]>([]);
  const progressFillRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced && progressFillRef.current) {
      progressFillRef.current.style.transform = "scaleY(1)";
    }

    const ctx = gsap.context(() => {
      const first = itemRefs.current[0];
      const last = itemRefs.current[steps.length - 1];

      if (!prefersReduced && first && last && progressFillRef.current) {
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top 30%",
          end: "bottom 70%",
          scrub: true,
          onUpdate: (self) => {
            if (progressFillRef.current) {
              progressFillRef.current.style.transform = `scaleY(${self.progress.toFixed(4)})`;
            }
          },
        });
      }

      itemRefs.current.forEach((node, idx) => {
        if (!node) return;
        ScrollTrigger.create({
          trigger: node,
          start: "top 55%",
          end: "bottom 55%",
          onEnter: () => setActiveIndex(idx),
          onEnterBack: () => setActiveIndex(idx),
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [steps.length]);

  return (
    <section ref={sectionRef} className="relative bg-[#060608] text-[#f4f2ec]">
      {/* Full-Bleed Sticky Cinema Backdrop (ZERO boxes, ZERO borders) */}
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
                  alt={`${step.titlePrimary} ${step.titleItalic}`}
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
              )}
            </div>
          );
        })}

        {/* Atmospheric cinema lighting gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#060608]/94 via-[#060608]/68 to-[#060608]/25" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#060608]/72 via-transparent to-[#060608]/88" />
      </div>

      {/* Frameless Floating Editorial Chapters */}
      <div className="relative z-10 -mt-[100vh] max-w-[1520px] mx-auto px-6 sm:px-10">
        <div className="pt-28 pb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4">
            <p className="flex items-center gap-3 text-[11px] tracking-[0.24em] uppercase text-[#a8a6a0]">
              <span className="w-2 h-2 rounded-full bg-[#cc1d1d]" />
              <span>Uzmanlık Alanları</span>
            </p>
            <h2 className="font-display text-4xl sm:text-6xl font-bold tracking-[-0.03em] leading-[0.98]">
              Tek çatı altında{" "}
              <span className="font-serif italic font-normal text-[1.12em]">dört disiplin</span>
            </h2>
          </div>

          <Link
            href="/hizmetler"
            data-magnetic="0.2"
            data-cursor-label="Keşfet"
            className="editorial-link text-xs tracking-[0.18em] uppercase text-[#f4f2ec] self-start md:self-auto"
          >
            <span>Tüm Hizmetler</span>
            <ArrowUpRight className="w-4 h-4" strokeWidth={1.6} />
          </Link>
        </div>

        <div className="relative pl-6 sm:pl-14 pb-28">
          {/* Minimal 1px editorial scroll rail */}
          <div aria-hidden="true" className="absolute left-0 top-12 bottom-24 w-px bg-white/15" />
          <div
            ref={progressFillRef}
            aria-hidden="true"
            className="absolute left-0 top-12 bottom-24 w-[2px] bg-[#cc1d1d] origin-top will-change-transform"
            style={{ transform: "scaleY(0)" }}
          />

          <div className="space-y-10">
            {steps.map((step, idx) => {
              const isActive = idx === activeIndex;
              return (
                <article
                  key={step.id}
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`min-h-[70vh] flex flex-col justify-center max-w-3xl py-12 transition-opacity duration-500 ${
                    isActive ? "opacity-100" : "opacity-35 hover:opacity-75"
                  }`}
                >
                  <div className="flex items-baseline gap-4 mb-5">
                    <span
                      className={`font-serif italic text-3xl sm:text-4xl transition-colors ${
                        isActive ? "text-[#cc1d1d]" : "text-[#8a8882]"
                      }`}
                    >
                      {step.number}
                    </span>
                    <span className="w-12 h-px bg-white/25 self-center" />
                    <span className="font-serif italic text-lg text-[#a8a6a0]">
                      0{steps.length}
                    </span>
                  </div>

                  <h3 className="font-display text-4xl sm:text-6xl lg:text-[70px] font-bold tracking-[-0.03em] leading-[0.98] text-[#f4f2ec]">
                    {step.titlePrimary}{" "}
                    <span className="font-serif italic font-normal tracking-[-0.01em] text-[1.08em] block sm:inline">
                      {step.titleItalic}
                    </span>
                  </h3>

                  <p className="mt-6 text-base sm:text-lg text-[#e4e2dc]/85 leading-relaxed max-w-xl">
                    {step.summary}
                  </p>

                  {/* Pure inline editorial slash separation — zero pills or boxes */}
                  <p className="mt-7 text-xs tracking-[0.16em] uppercase text-[#a8a6a0]">
                    {step.deliverables.join("   /   ")}
                  </p>

                  <div className="mt-9">
                    <Link
                      href={step.href}
                      data-magnetic="0.2"
                      data-cursor-label="Aç"
                      className="editorial-link text-xs tracking-[0.18em] uppercase text-[#f4f2ec]"
                    >
                      <span>Hizmeti Keşfet</span>
                      <ArrowUpRight className="w-4 h-4" strokeWidth={1.6} />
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