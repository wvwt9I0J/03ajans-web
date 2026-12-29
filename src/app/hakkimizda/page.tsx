import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AboutHeroStage } from "@/components/about/AboutHeroStage";
import { AboutVisualShowcase } from "@/components/AboutVisualShowcase";
import { ContactForm } from "@/components/ContactForm";
import { getVideoMeta } from "@/lib/media-urls";

export const metadata: Metadata = {
  title: "Hakkımızda — 03Ajans Kreatif Prodüksiyon Evi",
  description:
    "03Ajans; markanız için yüksek kaliteli prodüksiyon, stratejik sosyal medya yönetimi ve modern kurumsal kimlik çözümleri sunan kreatif dijital ajanstır.",
};

export default function AboutPage() {
  const studioVideo = getVideoMeta("ana-4");

  return (
    <div className="bg-[#060608] text-[#f4f2ec]">
      {/* Act 1: Real-Time Three.js 3D Faceted Obsidian Prism Opening */}
      <AboutHeroStage />

      {/* Act 2: Warm Museum Bone-Paper Centered Editorial Story + Vision & Mission Monograph */}
      <section className="py-28 sm:py-40 bg-[#f2efe8] text-[#09090b]">
        <div className="max-w-[1520px] mx-auto px-6 sm:px-10">
          {/* Centered Manifesto Monograph (Zero pixelated canvas, pure editorial typography) */}
          <div
            className="max-w-4xl mx-auto text-center space-y-8 pb-24 sm:pb-32 border-b border-black/14"
            data-reveal-up
          >
            <p className="inline-flex items-center gap-3 text-[11px] tracking-[0.24em] uppercase text-[#4b4945]">
              <span className="w-2 h-2 rounded-full bg-[#cc1d1d]" />
              <span>Biz Kimiz</span>
            </p>
            <h2 className="font-display text-4xl sm:text-6xl lg:text-[68px] font-bold tracking-[-0.035em] leading-[0.98]">
              Bütünleşik{" "}
              <span className="font-serif italic font-normal text-[1.12em]">kreatif ajans</span>{" "}
              yaklaşımı.
            </h2>
            <p className="font-serif italic text-2xl sm:text-3xl text-[#1b1a18] leading-[1.35] max-w-3xl mx-auto">
              03Ajans; grafik tasarım, sosyal medya içerik üretimi ve yönetimi ile profesyonel çekim
              ve medya prodüksiyonu alanlarında uzmanlaşmış bütünleşik bir kreatif prodüksiyon
              evidir.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left pt-6 max-w-3xl mx-auto text-[15px] text-[#363532] leading-relaxed">
              <p>
                Yalnızca masabaşı tasarımla sınırlı kalmıyor; markanızın ihtiyaç duyduğu fotoğraf ve
                video çekimlerinden medya prodüksiyonuna, sosyal medya stratejilerinden kurumsal
                kimlik ve basılı yayınlara kadar tüm görsel iletişim süreçlerini tek çatı altında
                yürütüyoruz.
              </p>
              <p>
                Sıfırdan bir marka kimliği oluşturmak, profesyonel ürün ve tanıtım çekimleri
                gerçekleştirmek veya sosyal medyanızı baştan sona yönetmek fark etmeksizin; her
                aşamada markanızın özünü yansıtan, yüksek estetiğe sahip ve sonuç odaklı çözümler
                üretiyoruz.
              </p>
            </div>

            <div className="pt-6 flex flex-wrap items-center justify-center gap-8 text-sm">
              <a
                href="mailto:info@03ajans.com"
                className="editorial-link font-medium text-[#09090b]"
              >
                <span>info@03ajans.com</span>
              </a>
              <span className="font-serif italic text-[#6f6d68]">·</span>
              <a
                href="mailto:hello@03ajans.com"
                className="editorial-link font-medium text-[#09090b]"
              >
                <span>hello@03ajans.com</span>
              </a>
            </div>
          </div>

          {/* Vision & Mission Editorial Spread */}
          <div className="pt-20 sm:pt-28 grid grid-cols-1 lg:grid-cols-12 gap-14">
            <div
              className="lg:col-span-6 space-y-6 lg:pr-14 lg:border-r border-black/14"
              data-reveal-up
            >
              <div className="flex items-baseline gap-3">
                <span className="font-serif italic text-3xl text-[#cc1d1d]">I.</span>
                <span className="text-[11px] tracking-[0.24em] uppercase text-[#4b4945]">
                  Vizyon
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.04]">
                Hem dijitalde hem sahada{" "}
                <span className="font-serif italic font-normal text-[1.1em]">özgün kimlik</span>
              </h2>
              <p className="text-base text-[#363532] leading-relaxed">
                03Ajans olarak vizyonumuz; tasarım, sosyal medya yönetimi ve profesyonel prodüksiyon
                gücümüzü birleştirerek markaların hem dijitalde hem de sahada özgün bir kimlik
                kazanmalarını sağlamaktır. Yaratıcı çekimler, etkileyici görseller ve dinamik içerik
                stratejileriyle markanızın hikâyesini rekabetçi pazarda en güçlü şekilde anlatıyoruz.
              </p>
            </div>

            <div
              className="lg:col-span-6 space-y-6 lg:pl-4"
              data-reveal-up
              data-reveal-delay="0.08"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-serif italic text-3xl text-[#09090b]">II.</span>
                <span className="text-[11px] tracking-[0.24em] uppercase text-[#4b4945]">
                  Misyon
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.04]">
                Uçtan uca{" "}
                <span className="font-serif italic font-normal text-[1.1em]">
                  yüksek standartlı üretim
                </span>
              </h2>
              <p className="text-base text-[#363532] leading-relaxed">
                03Ajans’ın misyonu; grafik tasarım, sosyal medya yönetimi, içerik üretimi ve medya
                prodüksiyonu alanlarında müşterilerimize uçtan uca, yenilikçi ve yüksek kaliteli
                çözümler sunmaktır. Saha çekimlerinden dijital stratejilere kadar sürecin her
                adımında kalite, esneklik ve uzun vadeli başarı odaklı çalışıyoruz.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Act 3: Museum Spotlight 3-Pillar + 3 Native 4:5 Artwork Triptych */}
      <AboutVisualShowcase />

      {/* Act 4: Frameless Cinema Interlude Strip */}
      <section className="pt-28 sm:pt-36 bg-[#060608]">
        <div
          data-image-curtain
          className="relative w-full h-[46vh] sm:h-[58vh] overflow-hidden"
        >
          <video
            src={studioVideo?.url ?? "/api/media/video/ana-4"}
            poster={studioVideo?.posterPath ?? "/media/posters/ana-4.webp"}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="w-full h-full object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#060608] via-[#060608]/25 to-[#060608]" />
          <div className="absolute inset-0 flex items-center justify-center px-6 text-center">
            <p className="font-serif italic text-3xl sm:text-5xl lg:text-6xl text-[#f4f2ec] max-w-4xl leading-tight">
              “Her marka, sıradanın dışına çıktığı anda hatırlanır.”
            </p>
          </div>
        </div>
      </section>

      {/* Act 5: Frameless Studio Contact Band */}
      <section className="py-28 sm:py-36 bg-[#060608]">
        <div className="max-w-[1520px] mx-auto px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-5 space-y-6" data-reveal-up>
            <p className="flex items-center gap-3 text-[11px] tracking-[0.24em] uppercase text-[#a8a6a0]">
              <span className="w-2 h-2 rounded-full bg-[#cc1d1d]" />
              <span>Birlikte Çalışalım</span>
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.02]">
              Bir sonraki işinizi{" "}
              <span className="font-serif italic font-normal text-[1.12em]">birlikte kuralım</span>
            </h2>
            <p className="text-sm sm:text-base text-[#a8a6a0] leading-relaxed max-w-md">
              Portfolyomuzu inceleyin veya doğrudan proje özetinizi paylaşın.
            </p>
            <div className="pt-2">
              <Link
                href="/portfolyo"
                data-magnetic="0.2"
                data-cursor-label="Aç"
                className="editorial-link text-xs tracking-[0.18em] uppercase text-[#f4f2ec]"
              >
                <span>Portfolyoya Geç</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.6} />
              </Link>
            </div>
          </div>
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}