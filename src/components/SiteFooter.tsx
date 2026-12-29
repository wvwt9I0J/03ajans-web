import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const SITE_LINKS = [
  { href: "/", label: "Ana Sayfa" },
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/portfolyo", label: "Portfolyo" },
  { href: "/iletisim", label: "İletişim" },
];

const SEO_LINKS = [
  { href: "/hizmetler", label: "Hizmetler" },
  { href: "/sektorel", label: "Sektörel Çözümler" },
  { href: "/hizmetler/produksiyon-video-fotograf-cekim", label: "Video Prodüksiyon" },
  { href: "/hizmetler/sosyal-medya-yonetimi", label: "Sosyal Medya Yönetimi" },
  { href: "/gizlilik-politikasi", label: "Gizlilik Politikası" },
];

export function SiteFooter() {
  return (
    <footer className="bg-[#070709] border-t border-white/10 text-[#f4f3ef]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 pt-20 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          <div className="lg:col-span-5 space-y-6">
            <Image
              src="/media/images/weblogo.webp"
              alt="03Ajans"
              width={180}
              height={34}
              className="h-8 w-auto object-contain"
            />
            <p className="text-[#a1a1aa] max-w-md leading-relaxed text-[15px]">
              Grafik tasarım, sosyal medya yönetimi ve saha prodüksiyon gücünü tek çatı altında
              toplayan kreatif stüdyo. Uzaktan strateji, yerinde çekim.
            </p>
            <div className="font-mono text-xs text-[#6c6c75] flex flex-wrap gap-x-6 gap-y-2 tabular-nums">
              <span>AFYONKARAHİSAR · TR</span>
              <span>38.7569° N / 30.5387° E</span>
              <span>REMOTE &amp; ON-SITE</span>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-sm font-medium text-[#f4f3ef]">Stüdyo</h2>
            <ul className="space-y-2.5 text-sm text-[#a1a1aa]">
              {SITE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-white transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-sm font-medium text-[#f4f3ef]">Uzmanlıklar</h2>
            <ul className="space-y-2.5 text-sm text-[#a1a1aa]">
              {SEO_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-white transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-sm font-medium text-[#f4f3ef]">Doğrudan İletişim</h2>
            <div className="space-y-2 text-sm">
              <a
                href="mailto:info@03ajans.com"
                className="flex items-center justify-between py-2 border-b border-white/10 text-[#f4f3ef] hover:text-[#cc1d1d] transition-colors"
              >
                <span>info@03ajans.com</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
              </a>
              <a
                href="mailto:hello@03ajans.com"
                className="flex items-center justify-between py-2 border-b border-white/10 text-[#f4f3ef] hover:text-[#cc1d1d] transition-colors"
              >
                <span>hello@03ajans.com</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
              </a>
              <a
                href="https://www.instagram.com/03ajans/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between py-2 border-b border-white/10 text-[#a1a1aa] hover:text-white transition-colors"
              >
                <span>Instagram / @03ajans</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#6c6c75]">
          <p className="font-mono tabular-nums">© 2026 03AJANS. Tüm hakları saklıdır.</p>
          <div className="flex items-center gap-6">
            <Link href="/gizlilik-politikasi" className="hover:text-[#f4f3ef] transition-colors">
              Gizlilik Politikası ve KVKK
            </Link>
            <Link href="/sitemap.xml" className="hover:text-[#f4f3ef] transition-colors font-mono">
              Sitemap
            </Link>
          </div>
        </div>
      </div>

      {/* Monumental typographic watermark anchored cleanly at footer floor */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-t border-white/6 select-none px-4 pt-2 pb-4"
      >
        <p className="font-display font-bold tracking-[-0.06em] leading-[0.82] text-[18vw] text-white/[0.04] text-center whitespace-nowrap">
          03AJANS
        </p>
      </div>
    </footer>
  );
}