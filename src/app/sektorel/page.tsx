import type { Metadata } from "next";
import { SECTOR_ENTRIES } from "@/lib/seo-catalog";
import { EditorialDirectoryList, type DirectoryItem } from "@/components/EditorialDirectoryList";

export const metadata: Metadata = {
  title: "Sektörel Dijital Pazarlama ve Prodüksiyon Çözümleri",
  description:
    "Sağlık, e-ticaret, mermer ve ağır sanayi, termal turizm, inşaat, otomotiv, yazılım ve moda dahil 12 sektöre özel 03Ajans çözümleri.",
};

const SECTOR_PREVIEWS = [
  "/media/images/ajans-01.webp",
  "/media/images/miahillbodrum-1774604643-3861986117013044959-67097597573.webp",
  "/media/images/demakhavacilik-1775228578-3867220057139883801-53722262488.webp",
  "/media/images/thelaperla-1771487681-3835839148234439031-58233597904.webp",
  "/media/images/bozbaydokum-1772618980-3845329169878436682-35824473499.webp",
  "/media/images/trediumbatarya-1773326880-3851267466437966746-529761812131.webp",
  "/media/images/ankaaluminyum-1775658814-3870829145740467414-7353292345.webp",
  "/media/images/ajans-03.webp",
];

export default function SectorsHubPage() {
  const items: DirectoryItem[] = SECTOR_ENTRIES.map((sector, idx) => ({
    slug: sector.slug,
    href: `/sektorel/${sector.slug}`,
    title: sector.title,
    lead: sector.lead,
    meta: sector.deliverables.slice(0, 2).join("  /  "),
    previewSrc: SECTOR_PREVIEWS[idx % SECTOR_PREVIEWS.length],
  }));

  return (
    <div className="bg-[#060608] text-[#f4f2ec]">
      <section className="relative pt-36 pb-20 sm:pb-28 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute right-[-2vw] top-20 overflow-hidden"
        >
          <span className="font-display font-extrabold text-[18vw] tracking-[-0.06em] leading-none text-stroke-light-subtle whitespace-nowrap">
            SEKTÖR
          </span>
        </div>

        <div className="relative z-10 max-w-[1520px] mx-auto px-6 sm:px-10 space-y-6">
          <p className="flex items-center gap-3 text-[11px] tracking-[0.24em] uppercase text-[#a8a6a0]">
            <span className="w-2 h-2 rounded-full bg-[#cc1d1d]" />
            <span>03Ajans Sektörel Uzmanlık</span>
          </p>
          <h1 className="font-display text-5xl sm:text-7xl lg:text-[84px] font-bold tracking-[-0.038em] leading-[0.94] max-w-5xl">
            ON İKİ SEKTÖRE ÖZEL{" "}
            <span className="font-serif italic font-normal text-[1.12em]">prodüksiyon</span> VE
            MARKA MİMARİSİ<span className="text-[#cc1d1d]">.</span>
          </h1>
          <p className="font-serif italic text-xl sm:text-2xl text-[#a8a6a0] max-w-2xl">
            Sağlıktan ağır sanayiye, turizmden modaya her sektörün kendi görsel dilini sahada
            kuruyoruz.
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