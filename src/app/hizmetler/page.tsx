import type { Metadata } from "next";
import { SERVICE_ENTRIES } from "@/lib/seo-catalog";
import { EditorialDirectoryList, type DirectoryItem } from "@/components/EditorialDirectoryList";

export const metadata: Metadata = {
  title: "Hizmetler — Prodüksiyon, Sosyal Medya ve Marka Kimliği",
  description:
    "03Ajans Afyon ve Türkiye geneli sosyal medya yönetimi, video prodüksiyon, grafik tasarım, kurumsal kimlik ve sektörel pazarlama hizmetleri.",
};

const SERVICE_PREVIEWS = [
  "/media/images/ajans-02.webp",
  "/media/posters/ana-2.webp",
  "/media/posters/ana-3.webp",
  "/media/images/ajans-01.webp",
  "/media/images/ajans-03.webp",
  "/media/images/demakhavacilik-1775228578-3867220057139883801-53722262488.webp",
];

export default function ServicesHubPage() {
  const items: DirectoryItem[] = SERVICE_ENTRIES.map((service, idx) => ({
    slug: service.slug,
    href: `/hizmetler/${service.slug}`,
    title: service.title,
    lead: service.lead,
    meta: service.deliverables.slice(0, 3).join("  /  "),
    previewSrc: SERVICE_PREVIEWS[idx % SERVICE_PREVIEWS.length],
  }));

  return (
    <div className="bg-[#060608] text-[#f4f2ec]">
      <section className="relative pt-36 pb-20 sm:pb-28 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute right-[-2vw] top-20 overflow-hidden"
        >
          <span className="font-display font-extrabold text-[18vw] tracking-[-0.06em] leading-none text-stroke-light-subtle whitespace-nowrap">
            DİSİPLİN
          </span>
        </div>

        <div className="relative z-10 max-w-[1520px] mx-auto px-6 sm:px-10 space-y-6">
          <p className="flex items-center gap-3 text-[11px] tracking-[0.24em] uppercase text-[#a8a6a0]">
            <span className="w-2 h-2 rounded-full bg-[#cc1d1d]" />
            <span>03Ajans Hizmetler</span>
          </p>
          <h1 className="font-display text-5xl sm:text-7xl lg:text-[84px] font-bold tracking-[-0.038em] leading-[0.94] max-w-5xl">
            MARKANIZIN TÜM GÖRSEL SÜREÇLERİ{" "}
            <span className="font-serif italic font-normal text-[1.12em]">tek çatı altında</span>
            <span className="text-[#cc1d1d]">.</span>
          </h1>
          <p className="font-serif italic text-xl sm:text-2xl text-[#a8a6a0] max-w-2xl">
            Her disiplin aynı sanat yönetimi masasında kurgulanır; sahada çekilir, dijitalde büyür.
          </p>
        </div>
      </section>

      <section className="pb-28 sm:pb-36">
        <div className="max-w-[1520px] mx-auto px-6 sm:px-10">
          <EditorialDirectoryList items={items} />
        </div>
      </section>
    </div>
  );
}