import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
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
      {/* Frameless Edge-to-Edge Cinema Opener */}
      <section className="relative min-h-[78vh] flex items-end overflow-hidden">
        <video
          src={studioVideo?.url ?? "/api/media/video/ana-4"}
          poster={studioVideo?.posterPath ?? "/media/posters/ana-4.webp"}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#060608] via-[#060608]/70 to-[#060608]/50" />

        <div className="relative z-10 max-w-[1520px] w-full mx-auto px-6 sm:px-10 pt-36 pb-20 sm:pb-24 space-y-5">
          <p className="flex items-center gap-3 text-[11px] tracking-[0.24em] uppercase text-[#d4d2cc]">
            <span className="w-2 h-2 rounded-full bg-[#cc1d1d]" />
            <span>03Ajans Kreatif Prodüksiyon Evi</span>
          </p>
          <h1 className="font-display text-4xl sm:text-6xl lg:text-[78px] font-bold tracking-[-0.035em] leading-[0.96] max-w-5xl">
            Yaratıcılık,{" "}
            <span className="font-serif italic font-normal text-[1.12em]">
              sahadaki prodüksiyon
            </span>{" "}
            ve stratejiyle birleşir.
          </h1>
        </div>
      </section>

      {/* Clean Centered Editorial Story (Zero pixelated canvas, pure typographic authority) */}
      <section className="py-28 sm:py-40">
        <div className="max-w-3xl mx-auto px-6 sm:px-10 text-center space-y-8" data-reveal-up>
          <p className="inline-flex items-center gap-3 text-[11px] tracking-[0.24em] uppercase text-[#a8a6a0]">
            <span className="w-2 h-2 rounded-full bg-[#cc1d1d]" />
            <span>Biz Kimiz</span>
          </p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] leading-[1.04]">
            Bütünleşik{" "}
            <span className="font-serif italic font-normal text-[1.12em]">kreatif ajans</span>{" "}
            yaklaşımı
          </h2>
          <p className="font-serif italic text-2xl sm:text-[28px] text-[#f4f2ec]/92 leading-[1.35]">
            03Ajans; grafik tasarım, sosyal medya içerik üretimi ve yönetimi ile profesyonel çekim
            ve medya prodüksiyonu alanlarında uzmanlaşmış bütünleşik bir kreatif prodüksiyon evidir.
          </p>
          <p className="text-base text-[#a8a6a0] leading-relaxed">
            Yalnızca masabaşı tasarımla sınırlı kalmıyor; markanızın ihtiyaç duyduğu fotoğraf ve
            video çekimlerinden medya prodüksiyonuna, sosyal medya stratejilerinden kurumsal kimlik
            ve basılı yayınlara kadar tüm görsel iletişim süreçlerini tek çatı altında yürütüyoruz.
          </p>
          <p className="text-base text-[#a8a6a0] leading-relaxed">
            Sıfırdan bir marka kimliği oluşturmak, profesyonel ürün ve tanıtım çekimleri
            gerçekleştirmek veya sosyal medyanızı baştan sona yönetmek fark etmeksizin; her aşamada
            markanızın özünü yansıtan, yüksek estetiğe sahip ve sonuç odaklı çözümler üretiyoruz.
          </p>

          <div className="pt-8 flex flex-wrap items-center justify-center gap-8 text-sm">
            <a
              href="mailto:info@03ajans.com"
              className="editorial-link text-[#f4f2ec]"
            >
              <span>info@03ajans.com</span>
            </a>
            <span className="font-serif italic text-[#6f6d68]">·</span>
            <a
              href="mailto:hello@03ajans.com"
              className="editorial-link text-[#f4f2ec]"
            >
              <span>hello@03ajans.com</span>
            </a>
          </div>
        </div>
      </section>

      {/* Warm Museum Bone-Paper Break: Vision & Mission */}
      <section className="py-28 sm:py-36 bg-[#f2efe8] text-[#09090b]">
        <div className="max-w-[1520px] mx-auto px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-14">
          <div
            className="lg:col-span-6 space-y-6 lg:pr-14 lg:border-r border-black/14"
            data-reveal-up
          >
            <div className="flex items-baseline gap-3">
              <span className="font-serif italic text-3xl text-[#cc1d1d]">I.</span>
              <span className="text-[11px] tracking-[0.24em] uppercase text-[#4b4945]">Vizyon</span>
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
              <span className="text-[11px] tracking-[0.24em] uppercase text-[#4b4945]">Misyon</span>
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
              çözümler sunmaktır. Saha çekimlerinden dijital stratejilere kadar sürecin her adımında
              kalite, esneklik ve uzun vadeli başarı odaklı çalışıyoruz.
            </p>
          </div>
        </div>
      </section>

      {/* Aligned 3 Pillars + 3 Native 4:5 Frameless Full-Width Visuals */}
      <AboutVisualShowcase />

      {/* Frameless Contact Band */}
      <section className="py-28 sm:py-36 bg-[#060608]">
        <div className="max-w-[1520px] mx-auto px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-5 space-y-6" data-reveal-up>
            <p className="flex items-center gap-3 text-[11px] tracking-[0.24em] uppercase text-[#a8a6a0]">
              <span className="w-2 h-2 rounded-full bg-[#cc1d1d]" />
              <span>03Ajans</span>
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