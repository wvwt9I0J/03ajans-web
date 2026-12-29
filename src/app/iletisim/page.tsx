import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { ContactStudioHero } from "@/components/contact/ContactStudioHero";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "İletişim — Proje Başlat",
  description:
    "Yeni bir projeye başlamak, çekim ve prodüksiyon planlamak veya marka iş birliği için 03Ajans ekibine ulaşın.",
};

const DIRECT_CHANNELS = [
  {
    numeral: "01",
    role: "Genel & Teklif",
    label: "info@03ajans.com",
    href: "mailto:info@03ajans.com",
    external: false,
  },
  {
    numeral: "02",
    role: "Kreatif Prodüksiyon",
    label: "hello@03ajans.com",
    href: "mailto:hello@03ajans.com",
    external: false,
  },
  {
    numeral: "03",
    role: "Sosyal Medya & Arşiv",
    label: "instagram.com/03ajans",
    href: "https://www.instagram.com/03ajans/",
    external: true,
  },
];

export default function ContactPage() {
  return (
    <div className="bg-[#060608] text-[#f4f2ec]">
      {/* Act 1: Real-Time Three.js 3D Architectural Armillary Sphere Studio Opener */}
      <ContactStudioHero />

      {/* Act 2: Warm Museum Bone-Paper Interactive Full-Width Direct Channels */}
      <section className="bg-[#f2efe8] text-[#09090b] py-24 sm:py-32">
        <div className="max-w-[1520px] mx-auto px-6 sm:px-10 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3" data-reveal-up>
              <p className="flex items-center gap-3 text-[11px] tracking-[0.24em] uppercase text-[#4b4945]">
                <span className="w-2 h-2 rounded-full bg-[#cc1d1d]" />
                <span>Doğrudan Hatlar</span>
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em]">
                Aracısız{" "}
                <span className="font-serif italic font-normal text-[1.12em]">stüdyo iletişimi</span>
              </h2>
            </div>
            <p className="font-serif italic text-lg text-[#4b4945] max-w-md">
              Afyonkarahisar merkezli · Türkiye ve yurt dışı uzaktan yönetim, lokasyonunuzda yerinde
              çekim.
            </p>
          </div>

          <div className="border-t border-black/15 divide-y divide-black/15">
            {DIRECT_CHANNELS.map((ch) => (
              <a
                key={ch.numeral}
                href={ch.href}
                target={ch.external ? "_blank" : undefined}
                rel={ch.external ? "noopener noreferrer" : undefined}
                data-cursor-label={ch.external ? "Aç" : "Yaz"}
                className="group py-8 sm:py-10 px-2 hover:px-6 hover:bg-[#09090b] hover:text-[#f4f2ec] transition-all duration-300 grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline"
              >
                <span className="md:col-span-2 font-serif italic text-2xl text-[#cc1d1d]">
                  {ch.numeral}.
                </span>
                <span className="md:col-span-3 text-xs tracking-[0.2em] uppercase opacity-70">
                  {ch.role}
                </span>
                <span className="md:col-span-6 font-display text-2xl sm:text-4xl lg:text-[44px] font-bold tracking-[-0.03em] break-all">
                  {ch.label}
                </span>
                <span className="md:col-span-1 flex md:justify-end">
                  <ArrowUpRight className="w-6 h-6 text-[#cc1d1d] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Act 3: Obsidian Frameless Project Brief Form */}
      <section id="proje-formu" className="scroll-mt-24 py-28 sm:py-36 bg-[#060608]">
        <div className="max-w-[1520px] mx-auto px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 items-start">
          <div className="lg:col-span-5 space-y-6" data-reveal-up>
            <p className="flex items-center gap-3 text-[11px] tracking-[0.24em] uppercase text-[#a8a6a0]">
              <span className="w-2 h-2 rounded-full bg-[#cc1d1d]" />
              <span>Proje Özeti</span>
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.0]">
              İletişim{" "}
              <span className="font-serif italic font-normal text-[1.12em]">formu</span>
            </h2>
            <p className="font-serif italic text-xl text-[#d4d2cc] leading-relaxed">
              Markanızın hedeflerini, çekim lokasyonunuzu ve takviminizi birkaç satırla paylaşın;
              size özel yol haritasıyla dönelim.
            </p>
          </div>

          <div className="lg:col-span-7 lg:pl-12 lg:border-l border-white/10">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}