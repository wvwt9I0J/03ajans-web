"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const STATEMENT_TOKENS: { word: string; italic?: boolean; crimson?: boolean }[] = [
  { word: "03Ajans" },
  { word: "yalnızca" },
  { word: "masabaşı" },
  { word: "tasarımla" },
  { word: "sınırlı" },
  { word: "kalmaz;" },
  { word: "sahadaki", italic: true, crimson: true },
  { word: "prodüksiyon", italic: true, crimson: true },
  { word: "gücünü," },
  { word: "stratejik" },
  { word: "sosyal", italic: true },
  { word: "medya", italic: true },
  { word: "yönetimini" },
  { word: "ve" },
  { word: "kalıcı" },
  { word: "marka", italic: true },
  { word: "kimliğini", italic: true },
  { word: "tek" },
  { word: "çatı" },
  { word: "altında" },
  { word: "kurar." },
];

export function ScrollWordManifesto() {
  const sectionRef = useRef<HTMLElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      wordRefs.current.forEach((el) => el?.style.setProperty("--word-progress", "1"));
      return;
    }

    const sec = sectionRef.current;
    if (!sec) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sec,
        start: "top 82%",
        end: "bottom 42%",
        scrub: 0.6,
        onUpdate: (self) => {
          const total = STATEMENT_TOKENS.length;
          const progress = self.progress;
          for (let i = 0; i < total; i++) {
            const el = wordRefs.current[i];
            if (!el) continue;
            const local = Math.min(1, Math.max(0, progress * (total + 3.2) - i));
            el.style.setProperty("--word-progress", local.toFixed(3));
          }
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-[#f2efe8] text-[#09090b] py-28 sm:py-40 border-y border-black/10"
    >
      <div className="max-w-[1520px] mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
          <div className="lg:col-span-3 space-y-4">
            <p className="inline-flex items-center gap-3 text-[11px] tracking-[0.24em] uppercase text-[#4b4945]">
              <span className="w-2 h-2 rounded-full bg-[#cc1d1d]" />
              <span>Manifesto</span>
            </p>
            <p className="font-serif italic text-xl text-[#272624] leading-snug">
              Uzaktan strateji ve sanat yönetimi, sahada doğrudan kamera ve ışık ekibi.
            </p>
          </div>

          <div className="lg:col-span-9">
            <p className="sr-only">{STATEMENT_TOKENS.map((t) => t.word).join(" ")}</p>
            <p
              aria-hidden="true"
              className="font-display text-3xl sm:text-5xl lg:text-[60px] font-semibold leading-[1.1] tracking-[-0.03em] text-[#09090b]"
            >
              {STATEMENT_TOKENS.map((token, idx) => (
                <span
                  key={`${token.word}-${idx}`}
                  ref={(el) => {
                    wordRefs.current[idx] = el;
                  }}
                  className={`word-token mr-[0.24em] ${
                    token.italic
                      ? "font-serif italic font-normal text-[1.12em] tracking-[-0.01em]"
                      : ""
                  } ${token.crimson ? "text-[#cc1d1d]" : ""}`}
                >
                  {token.word}
                </span>
              ))}
            </p>

            <div className="mt-20 pt-12 border-t border-black/12 grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="space-y-4" data-reveal-up>
                <div className="flex items-baseline gap-3">
                  <span className="font-serif italic text-2xl text-[#cc1d1d]">I.</span>
                  <h3 className="text-xs tracking-[0.22em] uppercase font-semibold text-[#09090b]">
                    Vizyonumuz
                  </h3>
                </div>
                <p className="text-[15px] sm:text-base text-[#363532] leading-relaxed">
                  Yaratıcılığı yenilikçi yaklaşımlarla harmanlayarak tasarım ve dijital dünyada fark
                  yaratmak; etkileyici tasarımlar ve sinematik içerikler aracılığıyla markaların
                  hedef kitleleriyle kalıcı bağlar kurmasını sağlamak.
                </p>
              </div>

              <div className="space-y-4" data-reveal-up data-reveal-delay="0.08">
                <div className="flex items-baseline gap-3">
                  <span className="font-serif italic text-2xl text-[#09090b]">II.</span>
                  <h3 className="text-xs tracking-[0.22em] uppercase font-semibold text-[#09090b]">
                    Misyonumuz
                  </h3>
                </div>
                <p className="text-[15px] sm:text-base text-[#363532] leading-relaxed">
                  Markaları öne çıkaran yüksek kaliteli, özgün tasarım çözümleri ve içerik yönetimi
                  sunmak; tüm dijital ve fiziksel mecralarda akılda kalıcı deneyimler oluşturmak.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}