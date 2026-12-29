"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Play } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const ThreeSculptureCanvas = dynamic(
  () => import("./ThreeSculptureCanvas").then((mod) => mod.ThreeSculptureCanvas),
  { ssr: false }
);

interface HeroScrollTheaterProps {
  heroVideoUrl: string;
  heroPoster: string;
}

export function HeroScrollTheater({ heroVideoUrl, heroPoster }: HeroScrollTheaterProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const handLeftRef = useRef<HTMLDivElement>(null);
  const handRightRef = useRef<HTMLDivElement>(null);
  const centerCrestRef = useRef<HTMLDivElement>(null);
  const sculptureWrapRef = useRef<HTMLDivElement>(null);
  const watermarkRef = useRef<HTMLDivElement>(null);
  const openingMetaRef = useRef<HTMLDivElement>(null);
  const bottomCueRef = useRef<HTMLDivElement>(null);
  const videoLayerRef = useRef<HTMLDivElement>(null);
  const videoElRef = useRef<HTMLVideoElement>(null);
  const cinemaCopyRef = useRef<HTMLDivElement>(null);
  const scrubFillRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const vid = videoElRef.current;
    const section = sectionRef.current;

    let observer: IntersectionObserver | null = null;
    if (vid && section) {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            vid.play().catch(() => {});
          } else {
            vid.pause();
          }
        },
        { threshold: 0.02 }
      );
      observer.observe(section);
    }

    if (prefersReduced) {
      if (videoLayerRef.current) videoLayerRef.current.style.opacity = "0.58";
      if (cinemaCopyRef.current) {
        cinemaCopyRef.current.style.opacity = "1";
        cinemaCopyRef.current.style.pointerEvents = "auto";
      }
      return () => observer?.disconnect();
    }

    const ctx = gsap.context(() => {
      // Composed opening entrance (readable immediately, soft editorial settle)
      gsap.from(".hero-opening-item", {
        y: 22,
        opacity: 0,
        duration: 1.05,
        stagger: 0.09,
        ease: "power4.out",
        clearProps: "transform,opacity",
      });

      // ScrollTrigger scrubbed choreography over 250vh sticky stage
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.9,
          onUpdate: (self) => {
            scrollProgressRef.current = self.progress;
            if (scrubFillRef.current) {
              scrubFillRef.current.style.transform = `scaleX(${self.progress.toFixed(4)})`;
            }
            if (cinemaCopyRef.current) {
              cinemaCopyRef.current.style.pointerEvents = self.progress > 0.48 ? "auto" : "none";
            }
          },
        },
      });

      // Act 1 (0 -> 0.56): Renaissance hands part outward & descend; crest & 3D sculpture recede
      tl.to(
        handLeftRef.current,
        { x: "-36vw", y: "26vh", rotate: -9, opacity: 0, ease: "none", duration: 0.56 },
        0
      )
        .to(
          handRightRef.current,
          { x: "36vw", y: "26vh", rotate: 9, opacity: 0, ease: "none", duration: 0.56 },
          0
        )
        .to(
          centerCrestRef.current,
          { y: "18vh", scale: 0.84, opacity: 0, ease: "none", duration: 0.48 },
          0
        )
        .to(
          sculptureWrapRef.current,
          { opacity: 0.04, ease: "none", duration: 0.62 },
          0.08
        )
        .to(
          watermarkRef.current,
          { scale: 1.14, opacity: 0, ease: "none", duration: 0.45 },
          0
        )
        .to(
          openingMetaRef.current,
          { y: -24, opacity: 0, ease: "none", duration: 0.35 },
          0
        )
        .to(
          bottomCueRef.current,
          { opacity: 0, ease: "none", duration: 0.32 },
          0.18
        )
        // Act 2 (0.12 -> 0.68): 100% frameless full-bleed cinema video blooms
        .fromTo(
          videoLayerRef.current,
          { opacity: 0.05, scale: 1.09 },
          { opacity: 1, scale: 1, ease: "none", duration: 0.58 },
          0.1
        )
        // Act 3 (0.48 -> 0.88): Luxury editorial cinema headline & actions settle cleanly
        .fromTo(
          cinemaCopyRef.current,
          { opacity: 0, y: 42 },
          { opacity: 1, y: 0, ease: "power2.out", duration: 0.38 },
          0.46
        );
    }, sectionRef);

    return () => {
      observer?.disconnect();
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-[250vh] bg-[#060608] text-[#f4f2ec]"
      aria-label="03Ajans Giriş Sahnesi"
    >
      {/* 100% FRAMELESS FULL-BLEED STICKY CINEMA STAGE */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Layer 1: Frameless Edge-to-Edge Cinema Showreel (zero boxes, zero borders) */}
        <div
          ref={videoLayerRef}
          className="absolute inset-0 w-full h-full will-change-transform"
          style={{ opacity: 0.05, transform: "scale(1.09)" }}
        >
          <video
            ref={videoElRef}
            src={heroVideoUrl}
            poster={heroPoster}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#060608] via-[#060608]/32 to-[#060608]/42" />
        </div>

        {/* Layer 2: Real-Time Three.js PBR Liquid-Obsidian Sculpture (TOXYO inspired 3D depth) */}
        <div
          ref={sculptureWrapRef}
          className="pointer-events-none absolute inset-0 z-[4] flex items-center justify-center opacity-95"
        >
          <div className="w-full h-full">
            <ThreeSculptureCanvas scrollProgressRef={scrollProgressRef} />
          </div>
        </div>

        {/* Layer 3: Monumental Hollow Architectural Watermark */}
        <div
          ref={watermarkRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[5] flex items-center justify-center overflow-hidden select-none"
        >
          <span className="font-display font-extrabold text-[19vw] tracking-[-0.06em] leading-none text-stroke-light-subtle whitespace-nowrap">
            YARATIM
          </span>
        </div>

        {/* Layer 4: Renaissance Engraved Hands + Centered 03Ajans Crest */}
        <div className="relative z-10 h-full w-full flex flex-col justify-between pt-24 pb-9">
          {/* Editorial Top Row — Pure High-Fashion Serif + Sans (zero developer mono!) */}
          <div
            ref={openingMetaRef}
            className="hero-opening-item w-full max-w-[1520px] mx-auto px-6 sm:px-10 flex items-center justify-between"
          >
            <span className="font-serif italic text-base sm:text-lg text-[#cc1d1d]">
              Yeni Dönem
            </span>
            <span className="hidden sm:inline text-[11px] tracking-[0.26em] uppercase text-[#a8a6a0]">
              Kreatif Prodüksiyon &amp; Marka Evi
            </span>
            <span className="font-serif italic text-base sm:text-lg text-[#f4f2ec]/80">
              Afyonkarahisar · Dünya
            </span>
          </div>

          {/* Center Renaissance Composition */}
          <div className="relative flex-1 flex items-center justify-center w-full">
            {/* Left Engraved Hand */}
            <div
              ref={handLeftRef}
              aria-hidden="true"
              className="hero-opening-item pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 w-[37vw] sm:w-[34vw] max-w-[530px] will-change-transform"
            >
              <Image
                src="/media/hero/hand-left.webp"
                alt=""
                width={672}
                height={450}
                priority
                className="w-full h-auto object-contain object-left select-none opacity-95 drop-shadow-[0_18px_40px_rgba(0,0,0,0.85)]"
              />
            </div>

            {/* Center 03AJANS Brand Crest */}
            <div
              ref={centerCrestRef}
              className="hero-opening-item relative z-20 flex flex-col items-center text-center px-6 will-change-transform"
            >
              <Image
                src="/media/images/03ajanslogo-02.webp"
                alt="03Ajans"
                width={360}
                height={264}
                priority
                className="w-[42vw] sm:w-[256px] lg:w-[306px] h-auto object-contain drop-shadow-[0_18px_48px_rgba(0,0,0,0.92)]"
              />
              <p className="mt-6 font-serif italic text-xl sm:text-2xl tracking-[0.02em] text-[#f4f2ec]/90">
                Sıradanın ötesinde yaratım
              </p>
            </div>

            {/* Right Engraved Hand */}
            <div
              ref={handRightRef}
              aria-hidden="true"
              className="hero-opening-item pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 w-[39vw] sm:w-[35vw] max-w-[550px] will-change-transform"
            >
              <Image
                src="/media/hero/hand-right.webp"
                alt=""
                width={800}
                height={490}
                priority
                className="w-full h-auto object-contain object-right select-none opacity-95 drop-shadow-[0_18px_40px_rgba(0,0,0,0.85)]"
              />
            </div>
          </div>

          {/* Minimal Editorial Scroll Progress Rail */}
          <div
            ref={bottomCueRef}
            className="w-full max-w-[1520px] mx-auto px-6 sm:px-10 flex items-center justify-between gap-6"
          >
            <span className="text-[11px] tracking-[0.24em] uppercase text-[#a8a6a0]">
              Sahada &amp; Ekranda
            </span>
            <div className="flex-1 max-w-[220px] h-px bg-white/15 overflow-hidden">
              <div
                ref={scrubFillRef}
                className="h-full w-full bg-[#cc1d1d] origin-left will-change-transform"
                style={{ transform: "scaleX(0)" }}
              />
            </div>
            <span className="font-serif italic text-sm text-[#f4f2ec]/80">
              Keşfetmek için kaydırın
            </span>
          </div>
        </div>

        {/* Layer 5: Frameless Cinema Editorial Headline & Magnetic Actions */}
        <div
          ref={cinemaCopyRef}
          className="absolute inset-x-0 bottom-14 sm:bottom-20 z-20 max-w-[1520px] mx-auto px-6 sm:px-10 flex flex-col lg:flex-row lg:items-end justify-between gap-10 will-change-transform"
          style={{ opacity: 0, pointerEvents: "none" }}
        >
          <div className="max-w-3xl space-y-5">
            <p className="flex items-center gap-3 text-[11px] tracking-[0.24em] uppercase text-[#f4f2ec]/75">
              <span className="w-2 h-2 rounded-full bg-[#cc1d1d]" />
              <span>03Ajans Kreatif Prodüksiyon</span>
            </p>
            <h1 className="font-display text-4xl sm:text-6xl lg:text-[78px] font-bold leading-[0.95] tracking-[-0.03em] text-[#f4f2ec]">
              Vizyonunuz,
              <br />
              <span className="font-serif italic font-normal text-[#f4f2ec] tracking-[-0.01em] text-[1.12em]">
                ustalığımızla
              </span>{" "}
              sahnede.
            </h1>
            <p className="text-sm sm:text-base text-[#e4e2dc]/85 max-w-xl leading-relaxed">
              Grafik tasarım, sosyal medya yönetimi ve yerinde fotoğraf-video prodüksiyonunu tek
              sanat yönetimi disiplini altında buluşturuyoruz.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-8">
            <Link
              href="/portfolyo"
              data-magnetic="0.22"
              data-cursor-label="İzle"
              className="inline-flex items-center gap-3 h-13 px-8 bg-[#f4f2ec] text-[#060608] text-xs tracking-[0.18em] uppercase font-semibold transition-colors duration-300 hover:bg-white"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Portfolyoyu İzle</span>
            </Link>
            <Link
              href="/iletisim"
              data-magnetic="0.22"
              data-cursor-label="Başlat"
              className="editorial-link text-xs tracking-[0.18em] uppercase text-[#f4f2ec]"
            >
              <span>Proje Başlat</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.6} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}