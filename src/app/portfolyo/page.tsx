import type { Metadata } from "next";
import { PortfolioExperience } from "@/components/portfolio/PortfolioExperience";
import { listPortfolioTopics } from "@/lib/repository";
import { getVideoMeta } from "@/lib/media-urls";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Portfolyo — Video Prodüksiyon & Marka Çalışmaları",
  description:
    "03Ajans tarafından üretilen dikey Reels videoları, tanıtım filmleri, kurumsal kimlik ve sosyal medya tasarım projeleri.",
};

export default async function PortfolioPage() {
  const topics = await listPortfolioTopics({ includeUnpublished: false });
  const headerVideo = getVideoMeta("ana-3");

  const totalVideos = topics.reduce(
    (sum, t) => sum + t.media.filter((m) => m.mediaType === "video").length,
    0
  );
  const totalImages = topics.reduce(
    (sum, t) => sum + t.media.filter((m) => m.mediaType === "image").length,
    0
  );

  return (
    <div className="bg-[#060608] text-[#f4f2ec]">
      <section className="relative min-h-[60vh] flex items-end overflow-hidden">
        <video
          src={headerVideo?.url ?? "/api/media/video/ana-3"}
          poster={headerVideo?.posterPath ?? "/media/posters/ana-3.webp"}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="absolute inset-0 w-full h-full object-cover opacity-28"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#060608] via-[#060608]/75 to-[#060608]/55" />

        <div className="relative z-10 max-w-[1520px] w-full mx-auto px-6 sm:px-10 pt-36 pb-16 sm:pb-20 flex flex-col lg:flex-row lg:items-end justify-between gap-10">
          <div className="space-y-5">
            <p className="flex items-center gap-3 text-[11px] tracking-[0.24em] uppercase text-[#d4d2cc]">
              <span className="w-2 h-2 rounded-full bg-[#cc1d1d]" />
              <span>03Ajans Arşivi</span>
            </p>
            <h1 className="font-display text-4xl sm:text-6xl lg:text-[78px] font-bold tracking-[-0.035em] leading-[0.96]">
              Seçili{" "}
              <span className="font-serif italic font-normal text-[1.12em]">markalar</span>
              <br />
              ve prodüksiyonlar.
            </h1>
          </div>

          <div className="flex items-end gap-10 pb-1">
            <div>
              <p className="font-serif italic text-4xl sm:text-5xl text-[#f4f2ec] leading-none">
                {topics.length}
              </p>
              <p className="text-[11px] tracking-[0.2em] uppercase text-[#a8a6a0] mt-2">Marka</p>
            </div>
            <div className="h-10 w-px bg-white/14" />
            <div>
              <p className="font-serif italic text-4xl sm:text-5xl text-[#f4f2ec] leading-none">
                {totalVideos}
              </p>
              <p className="text-[11px] tracking-[0.2em] uppercase text-[#a8a6a0] mt-2">Film</p>
            </div>
            <div className="h-10 w-px bg-white/14" />
            <div>
              <p className="font-serif italic text-4xl sm:text-5xl text-[#f4f2ec] leading-none">
                {totalImages}
              </p>
              <p className="text-[11px] tracking-[0.2em] uppercase text-[#a8a6a0] mt-2">Tasarım</p>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-28">
        <div className="max-w-[1520px] mx-auto px-6 sm:px-10">
          <PortfolioExperience topics={topics} />
        </div>
      </section>
    </div>
  );
}