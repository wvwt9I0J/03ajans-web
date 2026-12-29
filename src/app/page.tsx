import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { HeroScrollTheater } from "@/components/home/HeroScrollTheater";
import { EditorialCollageSection } from "@/components/home/EditorialCollageSection";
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
      titlePrimary: "Grafik Tasarım &",
      titleItalic: "Görsel Kimlik",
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
      titlePrimary: "Sosyal Medya",
      titleItalic: "Yönetimi",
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
      titlePrimary: "Fotoğraf &",
      titleItalic: "Video Prodüksiyonu",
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
      titlePrimary: "Kurumsal Kimlik &",
      titleItalic: "Marka Mimarisi",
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
      {/* Act 1: Real-Time 3D Obsidian Sculpture + Renaissance Hands -> Frameless Full-Bleed Cinema */}
      <HeroScrollTheater
        heroVideoUrl={heroVideo?.url ?? "/api/media/video/ana1"}
        heroPoster={heroVideo?.posterPath ?? "/media/posters/ana1.webp"}
      />

      {/* Act 2: Warm Bone-Paper Documentary Agency Collage */}
      <EditorialCollageSection topics={topics} />

      {/* Act 3: Infinite 360° Curved Showroom Carousel */}
      <CurvedReelShowcase topics={topics} />

      {/* Act 4: Scroll-Scrubbed Warm Bone-Paper Editorial Manifesto */}
      <ScrollWordManifesto />

      {/* Act 5: Frameless Full-Bleed Cinema 4-Discipline Chapters */}
      <DisciplineScrollTimeline steps={disciplines} />

      {/* Act 6: Crisp Native-Proportion 4-Up Frameless Lookbook */}
      <section className="py-28 sm:py-36 bg-[#060608] text-[#f4f2ec]">
        <div className="max-w-[1520px] mx-auto px-6 sm:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div className="space-y-4" data-reveal-up>
              <p className="flex items-center gap-3 text-[11px] tracking-[0.24em] uppercase text-[#a8a6a0]">
                <span className="w-2 h-2 rounded-full bg-[#cc1d1d]" />
                <span>Seçili Prodüksiyonlar</span>
              </p>
              <h2 className="font-display text-4xl sm:text-6xl font-bold tracking-[-0.03em] leading-[0.98]">
                Öne çıkan{" "}
                <span className="font-serif italic font-normal text-[1.12em]">
                  marka çalışmaları
                </span>
              </h2>
            </div>

            <Link
              href="/portfolyo"
              data-magnetic="0.2"
              data-cursor-label="Aç"
              className="editorial-link text-xs tracking-[0.18em] uppercase text-[#f4f2ec] self-start md:self-auto"
            >
              <span>Tüm {topics.length} Markayı Gör</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.6} />
            </Link>
          </div>

          <div
            data-reveal-group
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {featuredTopics.map((topic, idx) => (
              <Link
                key={topic.id}
                href={`/portfolyo#${topic.slug}`}
                data-reveal-item
                data-cursor-label="İncele"
                className="group flex flex-col focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#cc1d1d]"
              >
                <div
                  data-image-curtain
                  className="relative w-full aspect-[3/4] overflow-hidden bg-[#0e0e12]"
                >
                  <Image
                    src={topic.coverUrl ?? "/media/images/ajans-02.webp"}
                    alt={topic.title}
                    fill
                    quality={95}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#060608]/60 via-transparent to-transparent opacity-55 group-hover:opacity-20 transition-opacity duration-300" />
                  <span className="absolute top-4 left-4 font-serif italic text-lg text-white/90">
                    0{idx + 1}
                  </span>
                  <span className="absolute top-4 right-4 text-[11px] tracking-[0.16em] uppercase text-white/80">
                    {topic.media.length} Çalışma
                  </span>
                </div>

                <div className="pt-5 space-y-2 border-b border-white/10 pb-5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[#f4f2ec] group-hover:text-white transition-colors">
                      {topic.title}
                    </h3>
                    <ArrowUpRight className="w-4 h-4 text-[#a8a6a0] group-hover:text-[#cc1d1d] transition-colors shrink-0" />
                  </div>
                  <p className="font-serif italic text-base text-[#a8a6a0]">{topic.sector}</p>
                  <p className="text-sm text-[#8a8882] line-clamp-2 pt-1 leading-relaxed">
                    {topic.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Act 7: Exposed-Rule Sectoral Expertise Index on Warm Bone Paper */}
      <section className="py-24 sm:py-32 bg-[#f2efe8] text-[#09090b]">
        <div className="max-w-[1520px] mx-auto px-6 sm:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">
            <div className="space-y-4" data-reveal-up>
              <p className="flex items-center gap-3 text-[11px] tracking-[0.24em] uppercase text-[#4b4945]">
                <span className="w-2 h-2 rounded-full bg-[#cc1d1d]" />
                <span>Sektörel Deneyim</span>
              </p>
              <h2 className="font-display text-4xl sm:text-6xl font-bold tracking-[-0.03em] leading-[0.98]">
                On iki sektörde{" "}
                <span className="font-serif italic font-normal text-[1.12em]">
                  saha ve dijital uzmanlık
                </span>
              </h2>
            </div>

            <Link
              href="/sektorel"
              data-magnetic="0.2"
              data-cursor-label="Aç"
              className="editorial-link text-xs tracking-[0.18em] uppercase font-semibold text-[#09090b] self-start md:self-auto"
            >
              <span>Sektörel Rehber</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.6} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-black/14">
            {SECTOR_ENTRIES.map((sec, i) => (
              <Link
                key={sec.slug}
                href={`/sektorel/${sec.slug}`}
                data-cursor-label="Keşfet"
                className="group p-7 border-r border-b border-black/14 hover:bg-[#09090b] hover:text-[#f4f2ec] transition-colors duration-300 flex flex-col justify-between min-h-[164px]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif italic text-xl text-[#cc1d1d]">
                    {String(i + 1).padStart(2, "0")}.
                  </span>
                  <ArrowUpRight className="w-4 h-4 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                </div>
                <h3 className="font-display text-xl font-semibold tracking-[-0.02em] leading-snug mt-6">
                  {sec.shortTitle}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Act 8: Editorial FAQ + Frameless Direct Studio Brief */}
      <section className="py-28 sm:py-36 bg-[#060608] text-[#f4f2ec]">
        <div className="max-w-[1520px] mx-auto px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 items-start">
          <div className="lg:col-span-7 space-y-10">
            <div className="space-y-4" data-reveal-up>
              <p className="flex items-center gap-3 text-[11px] tracking-[0.24em] uppercase text-[#a8a6a0]">
                <span className="w-2 h-2 rounded-full bg-[#cc1d1d]" />
                <span>Sıkça Sorulanlar</span>
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.02]">
                Çalışma sürecimiz hakkında{" "}
                <span className="font-serif italic font-normal text-[1.12em]">net yanıtlar</span>
              </h2>
            </div>
            <FaqAccordion />
          </div>

          <div className="lg:col-span-5 space-y-8 lg:pl-10 lg:border-l border-white/10">
            <div className="space-y-3" data-reveal-up>
              <p className="flex items-center gap-3 text-[11px] tracking-[0.24em] uppercase text-[#a8a6a0]">
                <span className="w-2 h-2 rounded-full bg-[#cc1d1d]" />
                <span>Proje Başlat</span>
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em]">
                Markanız için{" "}
                <span className="font-serif italic font-normal text-[1.1em]">konuşalım</span>
              </h2>
              <p className="text-sm text-[#a8a6a0] leading-relaxed">
                Formu doldurun veya doğrudan{" "}
                <a
                  href="mailto:info@03ajans.com"
                  className="text-[#f4f2ec] underline underline-offset-4 hover:text-[#cc1d1d] transition-colors"
                >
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