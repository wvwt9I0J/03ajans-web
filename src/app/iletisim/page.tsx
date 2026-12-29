import type { Metadata } from "next";
import { ArrowUpRight, Globe, Mail, MapPin } from "lucide-react";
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
    <div className="pt-20 bg-[#070709] text-[#f4f3ef]">
      <section className="relative min-h-[46vh] flex items-end overflow-hidden border-b border-white/10">
        <video
          src={contactVideo?.url ?? "/api/media/video/ana-5"}
          poster={contactVideo?.posterPath ?? "/media/posters/ana-5.webp"}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="absolute inset-0 w-full h-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-[#070709]/55 to-[#070709]/30" />

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 py-16">
          <p className="font-mono text-xs text-[#d4d4d8] mb-3 flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-[#cc1d1d]" />
            <span>BİZE ULAŞIN</span>
          </p>
          <h1 className="font-display text-4xl sm:text-6xl font-semibold tracking-[-0.03em] max-w-3xl">
            Birlikte sıra dışı işlere imza atalım
          </h1>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
          <div className="lg:col-span-5 space-y-8">
            <p className="text-base text-[#d4d4d8] leading-relaxed">
              Yeni bir projeye başlamak, merak ettiklerinizi sormak veya nasıl iş birliği
              yapabileceğimizi keşfetmek için formu doldurabilir ya da doğrudan e-posta
              gönderebilirsiniz.
            </p>

            <div className="space-y-4">
              <a
                href="mailto:info@03ajans.com"
                className="flex items-center justify-between p-5 rounded-xl border border-white/10 bg-[#0f0f13] hover:border-white/25 transition-colors"
              >
                <div className="flex items-center gap-3.5">
                  <Mail className="w-4 h-4 text-[#cc1d1d]" strokeWidth={1.5} />
                  <div>
                    <p className="text-xs text-[#9898a0]">Genel &amp; Teklif</p>
                    <p className="text-sm font-medium text-[#f4f3ef]">info@03ajans.com</p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#9898a0]" />
              </a>

              <a
                href="mailto:hello@03ajans.com"
                className="flex items-center justify-between p-5 rounded-xl border border-white/10 bg-[#0f0f13] hover:border-white/25 transition-colors"
              >
                <div className="flex items-center gap-3.5">
                  <Mail className="w-4 h-4 text-[#a1a1aa]" strokeWidth={1.5} />
                  <div>
                    <p className="text-xs text-[#9898a0]">Kreatif Stüdyo</p>
                    <p className="text-sm font-medium text-[#f4f3ef]">hello@03ajans.com</p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#9898a0]" />
              </a>

              <a
                href="https://www.instagram.com/03ajans/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-5 rounded-xl border border-white/10 bg-[#0f0f13] hover:border-white/25 transition-colors"
              >
                <div className="flex items-center gap-3.5">
                  <Globe className="w-4 h-4 text-[#a1a1aa]" strokeWidth={1.5} />
                  <div>
                    <p className="text-xs text-[#9898a0]">Sosyal Medya</p>
                    <p className="text-sm font-medium text-[#f4f3ef]">instagram.com/03ajans</p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#9898a0]" />
              </a>

              <div className="flex items-start gap-3.5 p-5 rounded-xl border border-white/10 bg-[#0b0b0e]">
                <MapPin className="w-4 h-4 text-[#a1a1aa] mt-0.5 shrink-0" strokeWidth={1.5} />
                <div>
                  <p className="text-xs text-[#9898a0]">Çalışma Alanı</p>
                  <p className="text-sm text-[#f4f3ef] mt-0.5">
                    Afyonkarahisar merkezli · Türkiye ve yurt dışı uzaktan yönetim + yerinde saha çekimi
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-2xl border border-white/12 bg-[#0b0b0e] p-6 sm:p-10">
            <h2 className="font-display text-2xl font-medium mb-6">Proje İletişim Formu</h2>
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}