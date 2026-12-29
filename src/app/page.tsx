import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { HeroScrollTheater } from "@/components/home/HeroScrollTheater";
import { CurvedReelShowcase } from "@/components/home/CurvedReelShowcase";
import { ScrollWordManifesto } from "@/components/home/ScrollWordManifesto";
import {
  DisciplineScrollTimeline,
  type DisciplineStep,
} from "@/components/home/DisciplineScrollTimeline";
import { FaqAccordion } from "@/components/home/FaqAccordion";
import { ContactForm } from "@/components/ContactForm";
import { listPortfolioTopics } from "@/lib/repository";
import { getVideoMeta } from "@/lib/media-urls";
import { SECTOR_ENTRIES } from "@/lib/seo-catalog";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const topics = await listPortfolioTopics({ includeUnpublished: false });
  const heroVideo = getVideoMeta("ana1");
  const socialVideo = getVideoMeta("ana-2");
  const prodVideo = getVideoMeta("ana-3");

  const disciplines: DisciplineStep[] = [
    {
      id: "grafik-tasarim",
      number: "01",
      title: "Grafik Tasarım & Görsel Kimlik",
      summary:
        "Markanızın kimliğini öne çıkaran, ilk bakışta ayırt edilen yüksek kontrastlı dijital ve basılı tasarım sistemleri kurguluyoruz.",
      deliverables: ["Kampanya Görselleri", "Katalog & Yayın", "Ambalaj", "Açık Hava"],
      href: "/hizmetler/grafik-tasarim",
      mediaType: "image",
      src: "/media/images/ajans-01.webp",
    },
    {
      id: "sosyal-medya",
      number: "02",
      title: "Sosyal Medya Yönetimi",
      summary:
        "Hedef kitlenizle güçlü bağlar kuran, etkileşimi yüksek dikey video ve görsel içerikleri üretiyor, çekiyor ve yönetiyoruz.",
      deliverables: ["Reels Prodüksiyonu", "İçerik Stratejisi", "Grid Mimarisi", "Reklam Kreatifi"],
      href: "/hizmetler/sosyal-medya-yonetimi",
      mediaType: "video",
      src: socialVideo?.url ?? "/api/media/video/ana-2",
      poster: socialVideo?.posterPath ?? "/media/posters/ana-2.webp",
    },
    {
      id: "produksiyon",
      number: "03",
      title: "Fotoğraf & Video Prodüksiyonu",
      summary:
        "Bulunduğunuz şehir veya ülkede sahaya iniyor; 4K tanıtım filmi, ürün çekimi, kurgu ve renk düzenleme süreçlerini eksiksiz yönetiyoruz.",
      deliverables: ["Tanıtım Filmi", "Yerinde Saha Çekimi", "Ürün Fotoğrafı", "Color Grading"],
      href: "/hizmetler/produksiyon-video-fotograf-cekim",
      mediaType: "video",
      src: prodVideo?.url ?? "/api/media/video/ana-3",
      poster: prodVideo?.posterPath ?? "/media/posters/ana-3.webp",
    },
    {
      id: "kurumsal-kimlik",
      number: "04",
      title: "Kurumsal Kimlik & Marka",
      summary:
        "Yaratıcı stratejiler, özgün logo mimarisi ve yüksek hızlı web arayüzleriyle pazarda kalıcı iz bırakan markalar inşa ediyoruz.",
      deliverables: ["Logo & Brandbook", "Web Tasarım", "Kurumsal Katalog", "İhracat Sunumu"],
      href: "/hizmetler/kurumsal-kimlik-web-tasarim",
      mediaType: "image",
      src: "/media/images/ajans-03.webp",
    },
  ];

  const featuredTopics = topics.filter((t) => t.featured).slice(0, 4);

  return (
    <>
      <HeroScrollTheater
        heroVideoUrl={heroVideo?.url ?? "/api/media/video/ana1"}
        heroPoster={heroVideo?.posterPath ?? "/media/posters/ana1.webp"}
      />

      <CurvedReelShowcase topics={topics} />

      <ScrollWordManifesto />

      <DisciplineScrollTimeline steps={disciplines} />

      {/* Crisp Native-Proportion 4-Up Frameless Editorial Lookbook (Zero upscaling blur/distortion) */}
      <section className="py-24 sm:py-32 bg-[#070709]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="space-y-3">
              <p className="font-mono text-xs text-[#cc1d1d] tracking-[0.16em]">STÜDYO ARŞİVİ</p>
              <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em]">
                Öne çıkan marka çalışmaları
              </h2>
            </div>
            <Link
              href="/portfolyo"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#f4f3ef] border-b border-white/25 pb-1 hover:border-[#cc1d1d] transition-colors self-start md:self-auto"
            >
              <span>Tüm {topics.length} Markayı Gör</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredTopics.map((topic, idx) => (
              <Link
                key={topic.id}
                href={`/portfolyo#${topic.slug}`}
                className="group flex flex-col"
              >
                <div className="relative w-full aspect-[3/4] overflow-hidden bg-[#0f0f13]">
                  <Image
                    src={topic.coverUrl ?? "/media/images/ajans-02.webp"}
                    alt={topic.title}
                    fill
                    quality={95}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070709]/60 via-transparent to-transparent opacity-60 group-hover:opacity-25 transition-opacity duration-300" />
                  <span className="absolute top-3.5 left-3.5 font-mono text-[11px] text-white/85 tabular-nums">
                    0{idx + 1}
                  </span>
                  <span className="absolute top-3.5 right-3.5 font-mono text-[11px] text-white/80 tabular-nums">
                    {topic.media.length} Medya
                  </span>
                </div>

                <div className="pt-4 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-xl font-medium text-[#f4f3ef] group-hover:text-white transition-colors">
                      {topic.title}
                    </h3>
                    <ArrowUpRight className="w-4 h-4 text-[#a1a1aa] group-hover:text-[#cc1d1d] transition-colors shrink-0" />
                  </div>
                  <p className="text-xs font-mono text-[#9898a0]">{topic.sector}</p>
                  <p className="text-sm text-[#a1a1aa] line-clamp-2 pt-1 leading-relaxed">
                    {topic.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Sectoral Expertise Index (SEO Internal Linking Hub) */}
      <section className="py-20 sm:py-28 bg-[#f3f1eb] text-[#0a0a0d]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3">
              <p className="font-mono text-xs text-[#4b4b53] tracking-[0.16em]">SEKTÖREL DENEYİM</p>
              <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em]">
                12 sektörde saha ve dijital uzmanlık
              </h2>
            </div>
            <Link
              href="/sektorel"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#0a0a0d] border-b border-black/25 pb-1 hover:border-[#cc1d1d] transition-colors self-start md:self-auto"
            >
              <span>Sektörel Rehber</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-black/12">
            {SECTOR_ENTRIES.map((sec, i) => (
              <Link
                key={sec.slug}
                href={`/sektorel/${sec.slug}`}
                className="group p-6 border-r border-b border-black/12 hover:bg-[#0a0a0d] hover:text-[#f4f3ef] transition-colors duration-200 flex flex-col justify-between min-h-[144px]"
              >
                <div className="flex items-center justify-between font-mono text-xs opacity-60 tabular-nums">
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <h3 className="font-display text-lg font-medium leading-snug mt-4">
                  {sec.shortTitle}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ + Open Project Brief CTA */}
      <section className="py-24 sm:py-32 bg-[#070709] text-[#f4f3ef]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-7 space-y-10">
            <div className="space-y-3">
              <p className="font-mono text-xs text-[#cc1d1d] tracking-[0.16em]">SIKÇA SORULANLAR</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.03em]">
                Çalışma sürecimiz hakkında net yanıtlar
              </h2>
            </div>
            <FaqAccordion />
          </div>

          <div className="lg:col-span-5 space-y-6 lg:pl-6 lg:border-l border-white/10">
            <div className="space-y-2">
              <p className="font-mono text-xs text-[#cc1d1d] tracking-[0.16em]">PROJE BAŞLAT</p>
              <h2 className="font-display text-2xl sm:text-3xl font-medium">
                Markanız için konuşalım
              </h2>
              <p className="text-sm text-[#a1a1aa]">
                Formu doldurun veya doğrudan{" "}
                <a href="mailto:info@03ajans.com" className="text-[#f4f3ef] underline underline-offset-4">
                  info@03ajans.com
                </a>{" "}
                üzerinden ulaşın.
              </p>
            </div>
            <ContactForm compact />
          </div>
        </div>
      </section>
    </>
  );
}