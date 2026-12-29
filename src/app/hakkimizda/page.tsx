import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AboutVisualShowcase } from "@/components/AboutVisualShowcase";
import { ContactForm } from "@/components/ContactForm";
import { getVideoMeta } from "@/lib/media-urls";

export const metadata: Metadata = {
  title: "Hakkımızda — 03Ajans Kreatif Stüdyo",
  description:
    "03Ajans; markanız için yüksek kaliteli prodüksiyon, stratejik sosyal medya yönetimi ve modern kurumsal kimlik çözümleri sunan kreatif dijital ajanstır.",
};

export default function AboutPage() {
  const studioVideo = getVideoMeta("ana-4");

  return (
    <div className="bg-[#070709] text-[#f4f3ef]">
      {/* Frameless Edge-to-Edge Cinema Header */}
      <section className="relative min-h-[76vh] flex items-end overflow-hidden">
        <video
          src={studioVideo?.url ?? "/api/media/video/ana-4"}
          poster={studioVideo?.posterPath ?? "/media/posters/ana-4.webp"}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="absolute inset-0 w-full h-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-[#070709]/45 to-[#070709]/35" />

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 sm:px-10 pt-32 pb-20 sm:pb-24">
          <p className="font-mono text-xs text-[#cc1d1d] tracking-[0.16em] mb-4">
            03AJANS KREATİF STÜDYO
          </p>
          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-[-0.03em] leading-[1.0] max-w-4xl">
            Yaratıcılık, sahadaki prodüksiyon gücü ve stratejiyle birleşir
          </h1>
        </div>
      </section>

      {/* Clean Centered Editorial Studio Story */}
      <section className="py-24 sm:py-36">
        <div className="max-w-3xl mx-auto px-6 sm:px-10 text-center space-y-8">
          <p className="font-mono text-xs text-[#cc1d1d] tracking-[0.16em]">BİZ KİMİZ</p>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08]">
            Bütünleşik kreatif ajans yaklaşımı
          </h2>
          <p className="text-lg sm:text-xl text-[#f4f3ef]/90 leading-relaxed font-normal">
            03Ajans; grafik tasarım, sosyal medya içerik üretimi ve yönetimi ile profesyonel çekim
            ve medya prodüksiyonu alanlarında uzmanlaşmış bütünleşik bir kreatif ajanstır.
          </p>
          <p className="text-base text-[#a1a1aa] leading-relaxed">
            Yalnızca masabaşı tasarımla sınırlı kalmıyor; markanızın ihtiyaç duyduğu fotoğraf ve
            video çekimlerinden medya prodüksiyonuna, sosyal medya stratejilerinden kurumsal kimlik
            ve basılı yayınlara kadar tüm görsel iletişim süreçlerini tek çatı altında yürütüyoruz.
          </p>
          <p className="text-base text-[#a1a1aa] leading-relaxed">
            Sıfırdan bir marka kimliği oluşturmak, profesyonel ürün ve tanıtım çekimleri
            gerçekleştirmek veya sosyal medyanızı baştan sona yönetmek fark etmeksizin; her aşamada
            markanızın özünü yansıtan, yüksek estetiğe sahip ve sonuç odaklı çözümler üretiyoruz.
          </p>

          <div className="pt-6 flex flex-wrap items-center justify-center gap-6 text-sm font-mono">
            <a
              href="mailto:info@03ajans.com"
              className="text-[#f4f3ef] border-b border-white/25 pb-1 hover:border-[#cc1d1d] transition-colors"
            >
              info@03ajans.com
            </a>
            <span className="text-[#6c6c75]">·</span>
            <a
              href="mailto:hello@03ajans.com"
              className="text-[#f4f3ef] border-b border-white/25 pb-1 hover:border-[#cc1d1d] transition-colors"
            >
              hello@03ajans.com
            </a>
          </div>
        </div>
      </section>

      {/* Architectural Stone-Paper Break: Vision & Mission */}
      <section className="py-24 sm:py-32 bg-[#f3f1eb] text-[#0a0a0d]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-14">
          <div className="lg:col-span-6 space-y-5 lg:pr-12 lg:border-r border-black/12">
            <span className="font-mono text-xs text-[#cc1d1d] tracking-[0.16em]">VİZYON</span>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.02em]">
              Hem dijitalde hem sahada özgün kimlik
            </h2>
            <p className="text-base text-[#27272e] leading-relaxed">
              03Ajans olarak vizyonumuz; tasarım, sosyal medya yönetimi ve profesyonel prodüksiyon
              gücümüzü birleştirerek markaların hem dijitalde hem de sahada özgün bir kimlik
              kazanmalarını sağlamaktır. Yaratıcı çekimler, etkileyici görseller ve dinamik içerik
              stratejileriyle markanızın hikâyesini rekabetçi pazarda en güçlü şekilde anlatıyoruz.
            </p>
          </div>
          <div className="lg:col-span-6 space-y-5 lg:pl-4">
            <span className="font-mono text-xs text-[#4b4b53] tracking-[0.16em]">MİSYON</span>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.02em]">
              Uçtan uca yüksek standartlı üretim
            </h2>
            <p className="text-base text-[#27272e] leading-relaxed">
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

      {/* Contact Band */}
      <section className="py-24 sm:py-32 bg-[#070709]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
          <div className="lg:col-span-5 space-y-5">
            <p className="font-mono text-xs text-[#cc1d1d] tracking-[0.16em]">WE ARE 03AJANS</p>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em]">
              Bir sonraki işinizi birlikte kuralım
            </h2>
            <p className="text-sm text-[#a1a1aa] leading-relaxed">
              Portfolyomuzu inceleyin veya doğrudan proje özetinizi paylaşın.
            </p>
            <Link
              href="/portfolyo"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#f4f3ef] border-b border-white/25 pb-1 hover:border-[#cc1d1d] transition-colors"
            >
              <span>Portfolyoya Geç</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
            </Link>
          </div>
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}