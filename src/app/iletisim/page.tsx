import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { getVideoMeta } from "@/lib/media-urls";

export const metadata: Metadata = {
  title: "İletişim — Proje Başlat",
  description:
    "Yeni bir projeye başlamak, çekim ve prodüksiyon planlamak veya marka iş birliği için 03Ajans ekibine ulaşın.",
};

export default function ContactPage() {
  const contactVideo = getVideoMeta("ana-5");

  return (
    <div className="bg-[#060608] text-[#f4f2ec]">
      {/* Frameless Edge-to-Edge Cinema Opener */}
      <section className="relative min-h-[58vh] flex items-end overflow-hidden">
        <video
          src={contactVideo?.url ?? "/api/media/video/ana-5"}
          poster={contactVideo?.posterPath ?? "/media/posters/ana-5.webp"}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="absolute inset-0 w-full h-full object-cover opacity-48"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#060608] via-[#060608]/55 to-[#060608]/35" />

        <div className="relative z-10 max-w-[1520px] w-full mx-auto px-6 sm:px-10 pt-36 pb-16 sm:pb-20 space-y-5">
          <p className="flex items-center gap-3 text-[11px] tracking-[0.24em] uppercase text-[#d4d2cc]">
            <span className="w-2 h-2 rounded-full bg-[#cc1d1d]" />
            <span>Bize Ulaşın</span>
          </p>
          <h1 className="font-display text-4xl sm:text-6xl lg:text-[78px] font-bold tracking-[-0.035em] leading-[0.96] max-w-4xl">
            Birlikte{" "}
            <span className="font-serif italic font-normal text-[1.12em]">sıra dışı</span> işlere
            imza atalım.
          </h1>
        </div>
      </section>

      {/* Open Frameless Architectural Contact Studio (ZERO boxes or rounded cards) */}
      <section className="py-24 sm:py-32">
        <div className="max-w-[1520px] mx-auto px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 items-start">
          <div className="lg:col-span-5 space-y-10" data-reveal-up>
            <p className="font-serif italic text-2xl sm:text-[26px] text-[#f4f2ec]/90 leading-snug">
              Yeni bir projeye başlamak, çekim planlamak veya markanız için uzun soluklu bir yaratım
              ortaklığı kurmak için bize ulaşın.
            </p>

            <div className="border-t border-white/12 divide-y divide-white/12">
              <a
                href="mailto:info@03ajans.com"
                data-cursor-label="Yaz"
                className="group flex items-center justify-between py-6 transition-colors"
              >
                <div className="space-y-1">
                  <p className="text-[11px] tracking-[0.2em] uppercase text-[#8a8882]">
                    Genel &amp; Teklif
                  </p>
                  <p className="font-display text-xl sm:text-2xl font-semibold text-[#f4f2ec] group-hover:text-[#cc1d1d] transition-colors">
                    info@03ajans.com
                  </p>
                </div>
                <ArrowUpRight className="w-5 h-5 text-[#8a8882] group-hover:text-[#cc1d1d] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href="mailto:hello@03ajans.com"
                data-cursor-label="Yaz"
                className="group flex items-center justify-between py-6 transition-colors"
              >
                <div className="space-y-1">
                  <p className="text-[11px] tracking-[0.2em] uppercase text-[#8a8882]">
                    Kreatif Prodüksiyon
                  </p>
                  <p className="font-display text-xl sm:text-2xl font-semibold text-[#f4f2ec] group-hover:text-[#cc1d1d] transition-colors">
                    hello@03ajans.com
                  </p>
                </div>
                <ArrowUpRight className="w-5 h-5 text-[#8a8882] group-hover:text-[#cc1d1d] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href="https://www.instagram.com/03ajans/"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-label="Aç"
                className="group flex items-center justify-between py-6 transition-colors"
              >
                <div className="space-y-1">
                  <p className="text-[11px] tracking-[0.2em] uppercase text-[#8a8882]">
                    Sosyal Medya
                  </p>
                  <p className="font-display text-xl sm:text-2xl font-semibold text-[#f4f2ec] group-hover:text-[#cc1d1d] transition-colors">
                    @03ajans
                  </p>
                </div>
                <ArrowUpRight className="w-5 h-5 text-[#8a8882] group-hover:text-[#cc1d1d] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <div className="py-6 space-y-1">
                <p className="text-[11px] tracking-[0.2em] uppercase text-[#8a8882]">
                  Çalışma Alanı
                </p>
                <p className="text-base text-[#d4d2cc] leading-relaxed">
                  Afyonkarahisar merkezli · Türkiye ve yurt dışı uzaktan marka yönetimi,
                  lokasyonunuzda yerinde saha çekimi.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 lg:pl-12 lg:border-l border-white/10 space-y-8">
            <div className="space-y-2">
              <p className="text-[11px] tracking-[0.24em] uppercase text-[#cc1d1d]">
                Proje Özeti
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em]">
                İletişim{" "}
                <span className="font-serif italic font-normal text-[1.1em]">formu</span>
              </h2>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}