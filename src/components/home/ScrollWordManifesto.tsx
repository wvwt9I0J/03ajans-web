"use client";

import { useEffect, useRef } from "react";

const STATEMENT_WORDS =
  "03Ajans yalnızca masabaşı tasarımla sınırlı kalmaz; sahadaki prodüksiyon gücünü, stratejik sosyal medya yönetimini ve kalıcı marka kimliğini tek çatı altında kurar.".split(
    " "
  );

export function ScrollWordManifesto() {
  const sectionRef = useRef<HTMLElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      wordRefs.current.forEach((el) => el?.style.setProperty("--word-progress", "1"));
      return;
    }

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const sec = sectionRef.current;
      if (!sec) return;
      const rect = sec.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.85;
      const end = vh * 0.22;
      const progress = Math.min(1, Math.max(0, (start - rect.top) / (start - end + rect.height * 0.45)));
      const total = STATEMENT_WORDS.length;

      for (let i = 0; i < total; i++) {
        const el = wordRefs.current[i];
        if (!el) continue;
        const local = Math.min(1, Math.max(0, progress * (total + 3) - i));
        el.style.setProperty("--word-progress", local.toFixed(3));
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-[#f3f1eb] text-[#0a0a0d] py-24 sm:py-36 border-y border-black/10"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-3 space-y-3">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-[#4b4b53]">
              <span className="w-2 h-2 rounded-full bg-[#cc1d1d]" />
              <span>NEDEN 03AJANS</span>
            </div>
            <p className="text-sm text-[#4b4b53] leading-relaxed">
              Uzaktan strateji ve tasarım esnekliği, sahada doğrudan prodüksiyon ekibi.
            </p>
          </div>

          <div className="lg:col-span-9">
            <p className="sr-only">{STATEMENT_WORDS.join(" ")}</p>
            <p
              aria-hidden="true"
              className="font-display text-3xl sm:text-5xl lg:text-[54px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0a0a0d]"
            >
              {STATEMENT_WORDS.map((word, idx) => (
                <span
                  key={`${word}-${idx}`}
                  ref={(el) => {
                    wordRefs.current[idx] = el;
                  }}
                  className="word-token mr-[0.26em]"
                >
                  {word}
                </span>
              ))}
            </p>

            <div className="mt-16 pt-12 border-t border-black/12 grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-3">
                <h3 className="font-mono text-xs text-[#cc1d1d] font-medium">VİZYONUMUZ</h3>
                <p className="text-[15px] text-[#27272e] leading-relaxed">
                  Yaratıcılığı yenilikçi yaklaşımlarla harmanlayarak tasarım ve dijital dünyada fark
                  yaratmak; etkileyici tasarımlar ve içerikler aracılığıyla markaların hedef
                  kitleleriyle güçlü bağlar kurmasını sağlamak.
                </p>
              </div>
              <div className="space-y-3">
                <h3 className="font-mono text-xs text-[#0a0a0d] font-medium">MİSYONUMUZ</h3>
                <p className="text-[15px] text-[#27272e] leading-relaxed">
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