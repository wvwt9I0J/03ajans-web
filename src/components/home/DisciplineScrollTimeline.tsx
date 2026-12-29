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

const DWELL = 1.0;
const MOVE = 0.72;
const CYC = DWELL + MOVE;

function clamp01(v: number) {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function smoothstep(x: number) {
  const t = clamp01(x);
  return t * t * (3 - 2 * t);
}

/**
 * Kibori-Inspired Horizontal Cinema Wipe Stage ("Tek çatı altında dört disiplin").
 * Vertical scroll drives a pure derived state machine {scene, dwell, move}:
 * each chapter dwells in full-bleed cinema clarity, then a luminous Afyon-crimson razor
 * curtain wipes horizontally right-to-left across the entire viewport to unveil the next
 * discipline already standing live behind it. Clickable bottom chapter rail glides directly
 * to any discipline. Zero boxes, zero wheel hijacking, crisp vertical cinema layout on mobile.
 */
export function DisciplineScrollTimeline({ steps }: { steps: DisciplineStep[] }) {
  const count = steps.length;
  const span = count * DWELL + (count - 1) * MOVE;

  const sectionRef = useRef<HTMLElement>(null);
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const mediaInnerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const wipeLineRef = useRef<HTMLDivElement>(null);
  const progressBarRefs = useRef<(HTMLDivElement | null)[]>([]);
  const watermarkRef = useRef<HTMLSpanElement>(null);

  const [liveIdx, setLiveIdx] = useState(0);
  const [visibleVideoIndices, setVisibleVideoIndices] = useState<number[]>([0, 1]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || count === 0) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isDesktop = () => window.innerWidth >= 768;

    const applyProgress = (sp: number) => {
      if (!isDesktop()) return;

      const u = Math.min(span - 0.0001, clamp01(sp) * span);
      const i = Math.min(count - 1, Math.floor(u / CYC));
      const local = u - i * CYC;
      const dw = clamp01(local / DWELL);
      const f = i >= count - 1 ? 0 : clamp01((local - DWELL) / MOVE);
      const fe = smoothstep(f);

      // Index flips cleanly at 0.42 as the razor wipe crosses center
      const nextLive = Math.min(count - 1, f < 0.42 ? i : i + 1);
      setLiveIdx((prev) => (prev === nextLive ? prev : nextLive));

      const activePair = f > 0.001 && i + 1 < count ? [i, i + 1] : [i];
      setVisibleVideoIndices((prev) => {
        if (prev.length === activePair.length && prev.every((v, k) => v === activePair[k])) {
          return prev;
        }
        return activePair;
      });

      // Right-to-left horizontal wipe coordinate (100% -> 0%)
      const cutPct = (1 - fe) * 100;

      for (let k = 0; k < count; k++) {
        const layer = layerRefs.current[k];
        const inner = mediaInnerRefs.current[k];
        const bar = progressBarRefs.current[k];

        // Chapter rail progress bar
        if (bar) {
          const fill = k < i ? 1 : k === i ? (f > 0 ? 1 : dw) : 0;
          bar.style.transform = `scaleX(${fill.toFixed(4)})`;
        }

        if (!layer) continue;

        if (prefersReduced) {
          const show = k === nextLive;
          layer.style.opacity = show ? "1" : "0";
          layer.style.clipPath = "none";
          layer.style.zIndex = show ? "2" : "1";
          continue;
        }

        if (f > 0.002 && i + 1 < count) {
          if (k === i) {
            // Outgoing chapter clipped smoothly to the left of the crimson slice
            layer.style.opacity = "1";
            layer.style.clipPath = `inset(0 ${(100 - cutPct).toFixed(3)}% 0 0)`;
            layer.style.zIndex = "3";
          } else if (k === i + 1) {
            // Incoming chapter already live and waiting to the right of the slice
            layer.style.opacity = "1";
            layer.style.clipPath = `inset(0 0 0 ${cutPct.toFixed(3)}%)`;
            layer.style.zIndex = "4";
          } else {
            layer.style.opacity = "0";
            layer.style.clipPath = "inset(0 0 0 100%)";
            layer.style.zIndex = "1";
          }
        } else {
          const isCurrent = k === i;
          layer.style.opacity = isCurrent ? "1" : "0";
          layer.style.clipPath = isCurrent ? "inset(0 0 0 0)" : "inset(0 0 0 100%)";
          layer.style.zIndex = isCurrent ? "3" : "1";
        }

        // Subtle cinema Ken Burns zoom during dwell
        if (inner) {
          const scale = k === i ? 1.07 - dw * 0.07 : k === i + 1 ? 1.07 : 1.0;
          const shiftX = k === i ? -dw * 1.4 : 0;
          inner.style.transform = `translate3d(${shiftX.toFixed(2)}%, 0, 0) scale(${scale.toFixed(4)})`;
        }
      }

      // Luminous Afyon crimson vertical razor slice sweeping right -> left
      if (wipeLineRef.current) {
        const lineVisible = !prefersReduced && f > 0.01 && f < 0.99;
        wipeLineRef.current.style.opacity = lineVisible ? "1" : "0";
        wipeLineRef.current.style.left = `${cutPct.toFixed(3)}%`;
      }

      // Subtle architectural counter parallax
      if (watermarkRef.current) {
        const drift = (dw - 0.5) * -36;
        watermarkRef.current.style.transform = `translate3d(${drift.toFixed(1)}px, 0, 0)`;
      }
    };

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => applyProgress(self.progress),
      });
    }, sectionRef);

    applyProgress(0);
    const onResize = () => {
      ScrollTrigger.refresh();
    };
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      window.removeEventListener("resize", onResize);
      ctx.revert();
    };
  }, [count, span]);

  function jumpToDiscipline(targetIdx: number) {
    const section = sectionRef.current;
    if (!section) return;
    const rect = section.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
    const targetU = targetIdx * CYC + DWELL * 0.52;
    const targetSp = clamp01(targetU / span);
    const y = sectionTop + targetSp * scrollable;
    window.scrollTo({
      top: y,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  }

  return (
    <section
      ref={sectionRef}
      aria-label="Tek çatı altında dört disiplin"
      className="relative bg-[#060608] text-[#f4f2ec] md:h-[460vh]"
    >
      {/* DESKTOP: Full-Bleed Sticky Horizontal Cinema Wipe Stage */}
      <div className="hidden md:block sticky top-0 h-screen w-full overflow-hidden">
        {/* Background Media Layers (Clipped cleanly by crimson wipe line) */}
        {steps.map((step, idx) => {
          const shouldPlayVideo = visibleVideoIndices.includes(idx);
          return (
            <div
              key={step.id}
              ref={(el) => {
                layerRefs.current[idx] = el;
              }}
              aria-hidden={idx !== liveIdx}
              className="absolute inset-0 w-full h-full will-change-[clip-path,opacity]"
              style={{
                opacity: idx === 0 ? 1 : 0,
                clipPath: idx === 0 ? "inset(0 0 0 0)" : "inset(0 0 0 100%)",
              }}
            >
              <div
                ref={(el) => {
                  mediaInnerRefs.current[idx] = el;
                }}
                className="absolute inset-0 w-full h-full will-change-transform"
              >
                {step.mediaType === "video" ? (
                  shouldPlayVideo ? (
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

              {/* Cinema contrast grading so frameless foreground type dominates */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#060608]/92 via-[#060608]/58 to-[#060608]/24" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#060608]/90 via-transparent to-[#060608]/68" />
            </div>
          );
        })}

        {/* Razor-Sharp Afyon Crimson Wipe Curtain Line */}
        <div
          ref={wipeLineRef}
          aria-hidden="true"
          className="pointer-events-none absolute top-0 bottom-0 z-20 w-[2px] bg-[#cc1d1d] shadow-[0_0_26px_rgba(204,29,29,0.95)] opacity-0"
          style={{ left: "100%" }}
        />

        {/* Subtle Oversized Architectural Number Watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute right-10 top-1/2 -translate-y-1/2 z-10 overflow-hidden"
        >
          <span
            ref={watermarkRef}
            className="block font-serif italic text-[22vw] leading-none text-white/[0.055] will-change-transform"
          >
            {steps[liveIdx]?.number}
          </span>
        </div>

        {/* Foreground Editorial Stage Chrome */}
        <div className="relative z-30 h-full w-full max-w-[1520px] mx-auto px-10 pt-24 pb-10 flex flex-col justify-between">
          {/* Top Stage Bar */}
          <div className="flex items-end justify-between gap-6 border-b border-white/12 pb-6">
            <div className="space-y-2">
              <p className="flex items-center gap-3 text-[11px] tracking-[0.24em] uppercase text-[#a8a6a0]">
                <span className="w-2 h-2 rounded-full bg-[#cc1d1d]" />
                <span>Tek Çatı Altında Dört Disiplin</span>
              </p>
              <p className="font-serif italic text-xl text-[#f4f2ec]/85">
                Kaydırdıkça sahneler yatay kesitlerle açılır
              </p>
            </div>

            <div className="flex items-center gap-8">
              <span className="font-serif italic text-2xl text-[#f4f2ec]">
                <span className="text-[#cc1d1d]">{steps[liveIdx]?.number}</span>
                <span className="mx-2 text-white/30">/</span>
                <span className="text-[#a8a6a0]">0{count}</span>
              </span>
              <Link
                href="/hizmetler"
                data-magnetic="0.2"
                data-cursor-label="Keşfet"
                className="editorial-link text-xs tracking-[0.18em] uppercase text-[#f4f2ec]"
              >
                <span>Tüm Hizmetler</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.6} />
              </Link>
            </div>
          </div>

          {/* Center Chapter Copy Stack (only active chapter interactive; others hidden+inert) */}
          <div className="relative flex-1 flex items-center">
            {steps.map((step, idx) => {
              const isLive = idx === liveIdx;
              return (
                <article
                  key={step.id}
                  aria-hidden={!isLive}
                  className={`absolute inset-y-0 left-0 flex flex-col justify-center max-w-3xl transition-[opacity,transform] duration-500 ease-out ${
                    isLive
                      ? "opacity-100 translate-y-0 visible pointer-events-auto"
                      : "opacity-0 translate-y-5 invisible pointer-events-none"
                  }`}
                >
                  <span className="font-serif italic text-3xl text-[#cc1d1d] mb-4">
                    {step.number}.
                  </span>

                  <h2 className="font-display text-5xl lg:text-[74px] font-bold tracking-[-0.035em] leading-[0.95] text-[#f4f2ec]">
                    {step.titlePrimary}{" "}
                    <span className="font-serif italic font-normal tracking-[-0.01em] text-[1.12em] block">
                      {step.titleItalic}
                    </span>
                  </h2>

                  <p className="mt-6 text-base lg:text-lg text-[#e4e2dc]/88 leading-relaxed max-w-xl">
                    {step.summary}
                  </p>

                  <p className="mt-6 text-xs tracking-[0.18em] uppercase text-[#a8a6a0]">
                    {step.deliverables.join("   /   ")}
                  </p>

                  <div className="mt-9">
                    <Link
                      href={step.href}
                      tabIndex={isLive ? 0 : -1}
                      data-magnetic="0.22"
                      data-cursor-label="Aç"
                      className="inline-flex items-center gap-3 h-12 px-7 bg-[#f4f2ec] text-[#060608] text-xs tracking-[0.18em] uppercase font-semibold hover:bg-white transition-colors"
                    >
                      <span>Hizmeti Keşfet</span>
                      <ArrowUpRight className="w-4 h-4" strokeWidth={1.6} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Bottom Interactive Chapter Switcher Rail */}
          <div
            role="tablist"
            aria-label="Disiplin bölümleri"
            className="grid grid-cols-4 gap-6 pt-6 border-t border-white/12"
          >
            {steps.map((step, idx) => {
              const isLive = idx === liveIdx;
              return (
                <button
                  key={step.id}
                  type="button"
                  role="tab"
                  aria-selected={isLive}
                  onClick={() => jumpToDiscipline(idx)}
                  data-cursor-label="Geç"
                  className={`group text-left space-y-2.5 cursor-pointer transition-opacity duration-300 ${
                    isLive ? "opacity-100" : "opacity-50 hover:opacity-85"
                  }`}
                >
                  <div className="w-full h-[2px] bg-white/15 overflow-hidden">
                    <div
                      ref={(el) => {
                        progressBarRefs.current[idx] = el;
                      }}
                      className="h-full w-full bg-[#cc1d1d] origin-left will-change-transform"
                      style={{ transform: idx === 0 ? "scaleX(0.3)" : "scaleX(0)" }}
                    />
                  </div>
                  <div className="flex items-baseline gap-2.5">
                    <span
                      className={`font-serif italic text-lg ${
                        isLive ? "text-[#cc1d1d]" : "text-[#a8a6a0]"
                      }`}
                    >
                      {step.number}
                    </span>
                    <span className="font-display text-sm lg:text-base font-semibold tracking-[-0.01em] text-[#f4f2ec] truncate">
                      {step.titlePrimary.replace(/&$/, "").trim()}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* MOBILE: Clean Frameless Stacked Cinema Chapters (zero pin trap on touchscreens) */}
      <div className="md:hidden py-20 space-y-12">
        <div className="px-6 space-y-3">
          <p className="flex items-center gap-3 text-[11px] tracking-[0.24em] uppercase text-[#a8a6a0]">
            <span className="w-2 h-2 rounded-full bg-[#cc1d1d]" />
            <span>Uzmanlık Alanları</span>
          </p>
          <h2 className="font-display text-4xl font-bold tracking-[-0.03em] leading-[0.98]">
            Tek çatı altında{" "}
            <span className="font-serif italic font-normal text-[1.12em]">dört disiplin</span>
          </h2>
        </div>

        <div className="divide-y divide-white/10">
          {steps.map((step) => (
            <article key={step.id} className="relative min-h-[72vh] flex items-end overflow-hidden">
              <div className="absolute inset-0">
                {step.mediaType === "video" ? (
                  <video
                    src={step.src}
                    poster={step.poster}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover opacity-55"
                  />
                ) : (
                  <Image
                    src={step.src}
                    alt={`${step.titlePrimary} ${step.titleItalic}`}
                    fill
                    sizes="100vw"
                    className="object-cover opacity-55"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#060608] via-[#060608]/55 to-[#060608]/25" />
              </div>

              <div className="relative z-10 w-full px-6 py-12 space-y-4">
                <span className="font-serif italic text-2xl text-[#cc1d1d] block">
                  {step.number}.
                </span>
                <h3 className="font-display text-3xl font-bold tracking-[-0.03em] leading-[1.02]">
                  {step.titlePrimary}{" "}
                  <span className="font-serif italic font-normal text-[1.1em] block">
                    {step.titleItalic}
                  </span>
                </h3>
                <p className="text-sm text-[#e4e2dc]/85 leading-relaxed">{step.summary}</p>
                <p className="text-[11px] tracking-[0.16em] uppercase text-[#a8a6a0]">
                  {step.deliverables.join(" / ")}
                </p>
                <div className="pt-2">
                  <Link
                    href={step.href}
                    className="editorial-link text-xs tracking-[0.18em] uppercase text-[#f4f2ec]"
                  >
                    <span>Hizmeti Keşfet</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}