"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { animate, stagger } from "animejs";
import { ArrowUpRight, Play } from "lucide-react";

interface HeroScrollTheaterProps {
  heroVideoUrl: string;
  heroPoster: string;
}

export function HeroScrollTheater({ heroVideoUrl, heroPoster }: HeroScrollTheaterProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const handLeftRef = useRef<HTMLDivElement>(null);
  const handRightRef = useRef<HTMLDivElement>(null);
  const centerCrestRef = useRef<HTMLDivElement>(null);
  const openingMetaRef = useRef<HTMLDivElement>(null);
  const videoLayerRef = useRef<HTMLDivElement>(null);
  const videoElRef = useRef<HTMLVideoElement>(null);
  const cinemaCopyRef = useRef<HTMLDivElement>(null);
  const scrubFillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Choreographed Renaissance opening entrance with Anime.js v4
    if (!prefersReduced) {
      animate(".hero-intro-fade", {
        opacity: [0, 1],
        translateY: [18, 0],
        duration: 900,
        delay: stagger(100, { start: 80 }),
        ease: "outExpo",
      });
    }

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
      if (videoLayerRef.current) videoLayerRef.current.style.opacity = "0.65";
      if (cinemaCopyRef.current) cinemaCopyRef.current.style.opacity = "1";
      return () => observer?.disconnect();
    }

    let rafId = 0;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    const render = () => {
      rafId = 0;
      const el = sectionRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      const p = Math.min(1, Math.max(0, -rect.top / scrollable));

      // Act 1 (0 -> 0.58): Hands and 03Ajans crest descend & part as user scrolls down
      const depart = Math.min(1, p / 0.58);
      const easeDepart = depart * depart * (3 - 2 * depart);

      // Act 2 (0.12 -> 0.72): Frameless full-bleed cinema video blooms edge-to-edge
      const videoReveal = Math.min(1, Math.max(0, (p - 0.1) / 0.52));
      const easeVideo = videoReveal * videoReveal * (3 - 2 * videoReveal);

      // Act 3 (0.42 -> 0.85): Frameless cinema headline & actions settle over full-bleed video
      const copyReveal = Math.min(1, Math.max(0, (p - 0.38) / 0.36));

      // Smooth pointer parallax only while opening scene is visible
      pointer.x += (pointer.tx - pointer.x) * 0.08;
      pointer.y += (pointer.ty - pointer.y) * 0.08;
      const idleFactor = 1 - easeDepart;

      if (handLeftRef.current) {
        const tx = -easeDepart * 36 + pointer.x * -1.4 * idleFactor;
        const ty = easeDepart * 28 + pointer.y * 1.1 * idleFactor;
        const rot = -easeDepart * 8;
        handLeftRef.current.style.transform = `translate3d(${tx}vw, ${ty}vh, 0) rotate(${rot}deg)`;
        handLeftRef.current.style.opacity = String(Math.max(0, 1 - easeDepart * 1.15));
      }

      if (handRightRef.current) {
        const tx = easeDepart * 36 + pointer.x * 1.4 * idleFactor;
        const ty = easeDepart * 28 + pointer.y * -1.1 * idleFactor;
        const rot = easeDepart * 8;
        handRightRef.current.style.transform = `translate3d(${tx}vw, ${ty}vh, 0) rotate(${rot}deg)`;
        handRightRef.current.style.opacity = String(Math.max(0, 1 - easeDepart * 1.15));
      }

      if (centerCrestRef.current) {
        const ty = easeDepart * 22 + pointer.y * -0.6 * idleFactor;
        const sc = 1 - easeDepart * 0.18;
        centerCrestRef.current.style.transform = `translate3d(0, ${ty}vh, 0) scale(${sc})`;
        centerCrestRef.current.style.opacity = String(Math.max(0, 1 - easeDepart * 1.25));
      }

      if (openingMetaRef.current) {
        openingMetaRef.current.style.opacity = String(Math.max(0, 1 - easeDepart * 1.6));
        openingMetaRef.current.style.transform = `translate3d(0, ${easeDepart * 24}px, 0)`;
      }

      if (videoLayerRef.current) {
        const vidScale = 1.1 - easeVideo * 0.1;
        videoLayerRef.current.style.opacity = String(0.06 + easeVideo * 0.94);
        videoLayerRef.current.style.transform = `scale(${vidScale.toFixed(4)})`;
      }

      if (cinemaCopyRef.current) {
        cinemaCopyRef.current.style.opacity = String(copyReveal);
        cinemaCopyRef.current.style.transform = `translate3d(0, ${(1 - copyReveal) * 34}px, 0)`;
        cinemaCopyRef.current.style.pointerEvents = copyReveal > 0.35 ? "auto" : "none";
      }

      if (scrubFillRef.current) {
        scrubFillRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
      }

      if (Math.abs(pointer.tx - pointer.x) > 0.02 || Math.abs(pointer.ty - pointer.y) > 0.02) {
        rafId = requestAnimationFrame(render);
      }
    };

    const schedule = () => {
      if (!rafId) rafId = requestAnimationFrame(render);
    };

    const onPointerMove = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
      schedule();
    };

    render();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => {
      observer?.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-[240vh] bg-[#070709] text-[#f4f3ef]"
      aria-label="03Ajans Giriş Sahnesi"
    >
      {/* 100% FRAMELESS FULL-BLEED STICKY VIEWPORT */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Layer 1: Frameless Edge-to-Edge Cinema Video (ZERO box, ZERO border, ZERO border-radius) */}
        <div
          ref={videoLayerRef}
          className="absolute inset-0 w-full h-full will-change-transform"
          style={{ opacity: 0.06, transform: "scale(1.1)" }}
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
          <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-[#070709]/35 to-[#070709]/45" />
        </div>

        {/* Layer 2: Renaissance Opening — Left Hand + Centered 03Ajans Logo + Right Hand */}
        <div className="relative z-10 h-full w-full flex flex-col justify-between pt-24 pb-10">
          {/* Top Editorial Anchors (inspired by 74d637d5bdb10d9473636475caf230a6.jpg) */}
          <div
            ref={openingMetaRef}
            className="hero-intro-fade w-full max-w-[1440px] mx-auto px-6 sm:px-10 flex items-center justify-between text-[11px] sm:text-xs font-mono tracking-[0.18em] text-[#cc1d1d] will-change-transform"
          >
            <span>YENİ DÖNEM</span>
            <span className="hidden sm:inline text-[#f4f3ef]/70">KREATİF PRODÜKSİYON</span>
            <span>03AJANS · 2026</span>
          </div>

          {/* Center Monumental Composition: Left Hand — 03AJANS Crest — Right Hand */}
          <div className="relative flex-1 flex items-center justify-center w-full">
            {/* Left Engraved Hand reaching from left viewport edge */}
            <div
              ref={handLeftRef}
              aria-hidden="true"
              className="hero-intro-fade pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 w-[38vw] sm:w-[35vw] max-w-[540px] will-change-transform"
            >
              <Image
                src="/media/hero/hand-left.webp"
                alt=""
                width={672}
                height={450}
                priority
                className="w-full h-auto object-contain object-left select-none opacity-92"
              />
            </div>

            {/* Center 03AJANS Brand Crest Logo */}
            <div
              ref={centerCrestRef}
              className="hero-intro-fade relative z-20 flex flex-col items-center text-center px-6 will-change-transform"
            >
              <Image
                src="/media/images/03ajanslogo-02.webp"
                alt="03Ajans"
                width={360}
                height={264}
                priority
                className="w-[44vw] sm:w-[270px] lg:w-[320px] h-auto object-contain drop-shadow-[0_12px_40px_rgba(0,0,0,0.85)]"
              />
              <p className="mt-6 font-display text-sm sm:text-base tracking-[0.22em] text-[#f4f3ef]/80 uppercase">
                Sıradanın Ötesinde Yaratım
              </p>
            </div>

            {/* Right Engraved Hand reaching from right viewport edge */}
            <div
              ref={handRightRef}
              aria-hidden="true"
              className="hero-intro-fade pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 w-[40vw] sm:w-[36vw] max-w-[560px] will-change-transform"
            >
              <Image
                src="/media/hero/hand-right.webp"
                alt=""
                width={800}
                height={490}
                priority
                className="w-full h-auto object-contain object-right select-none opacity-92"
              />
            </div>
          </div>

          {/* Bottom Open Micro-Typography (disappears cleanly as cinema copy enters) */}
          <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-10 flex items-center justify-between gap-6 text-[11px] font-mono text-[#a1a1aa]">
            <span>YARATIM · PRODÜKSİYON</span>
            <div className="flex-1 max-w-[200px] h-px bg-white/15 overflow-hidden">
              <div
                ref={scrubFillRef}
                className="h-full w-full bg-[#cc1d1d] origin-left will-change-transform"
                style={{ transform: "scaleX(0)" }}
              />
            </div>
            <span>AŞAĞI KAYDIR</span>
          </div>
        </div>

        {/* Layer 3: Frameless Cinema Headline + Open CTAs revealed over full-bleed video */}
        <div
          ref={cinemaCopyRef}
          className="absolute inset-x-0 bottom-16 sm:bottom-20 z-20 max-w-[1440px] mx-auto px-6 sm:px-10 flex flex-col lg:flex-row lg:items-end justify-between gap-8 will-change-transform"
          style={{ opacity: 0, pointerEvents: "none" }}
        >
          <div className="max-w-2xl space-y-4">
            <p className="font-mono text-xs text-[#cc1d1d] tracking-[0.14em]">
              03AJANS KREATİF STÜDYO
            </p>
            <h1 className="font-display text-4xl sm:text-6xl lg:text-[72px] font-semibold leading-[0.98] tracking-[-0.03em] text-[#f4f3ef]">
              Vizyonunuz,
              <br />
              ustalığımızla sahnede
            </h1>
            <p className="text-sm sm:text-base text-[#e4e4e7] max-w-xl leading-relaxed">
              Grafik tasarım, sosyal medya yönetimi ve yerinde fotoğraf-video prodüksiyonunu
              tek çatı altında kurguluyoruz.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="/portfolyo"
              className="inline-flex items-center gap-2.5 h-12 px-7 rounded-full bg-[#f4f3ef] text-[#070709] text-sm font-medium transition-colors duration-200 hover:bg-white"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Portfolyoyu İzle</span>
            </Link>
            <Link
              href="/iletisim"
              className="inline-flex items-center gap-2 py-2 text-sm font-medium text-[#f4f3ef] border-b border-white/40 hover:border-[#cc1d1d] transition-colors"
            >
              <span>Proje Başlat</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}