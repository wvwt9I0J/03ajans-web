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
    <footer className="bg-[#060608] border-t border-white/[0.09] text-[#f4f2ec]">
      <div className="max-w-[1520px] mx-auto px-6 sm:px-10 pt-24 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 pb-20 border-b border-white/[0.09]">
          <div className="lg:col-span-5 space-y-6">
            <Image
              src="/media/images/weblogo.webp"
              alt="03Ajans"
              width={180}
              height={34}
              className="h-7 w-auto object-contain"
            />
            <p className="font-serif italic text-2xl sm:text-3xl leading-[1.25] text-[#f4f2ec]/90 max-w-md">
              Sahada gerçek prodüksiyon, ekranda kalıcı marka mimarisi.
            </p>
            <p className="text-sm text-[#8a8882] max-w-sm leading-relaxed">
              Afyonkarahisar merkezli kreatif prodüksiyon evi. Türkiye ve dünya genelinde uzaktan
              strateji, lokasyonunuzda tam donanımlı çekim.
            </p>
          </div>

          <div className="lg:col-span-2 space-y-5">
            <h2 className="text-[11px] tracking-[0.2em] uppercase text-[#8a8882]">Stüdyo</h2>
            <ul className="space-y-3 text-sm text-[#d4d2cc]">
              {SITE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-white transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-5">
            <h2 className="text-[11px] tracking-[0.2em] uppercase text-[#8a8882]">Uzmanlıklar</h2>
            <ul className="space-y-3 text-sm text-[#d4d2cc]">
              {SEO_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-white transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-5">
            <h2 className="text-[11px] tracking-[0.2em] uppercase text-[#8a8882]">
              Doğrudan İletişim
            </h2>
            <div className="space-y-1 text-sm">
              <a
                href="mailto:info@03ajans.com"
                className="group flex items-center justify-between py-3 border-b border-white/[0.09] text-[#f4f2ec] hover:text-[#cc1d1d] transition-colors"
              >
                <span>info@03ajans.com</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.5} />
              </a>
              <a
                href="mailto:hello@03ajans.com"
                className="group flex items-center justify-between py-3 border-b border-white/[0.09] text-[#f4f2ec] hover:text-[#cc1d1d] transition-colors"
              >
                <span>hello@03ajans.com</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.5} />
              </a>
              <a
                href="https://www.instagram.com/03ajans/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between py-3 border-b border-white/[0.09] text-[#a8a6a0] hover:text-white transition-colors"
              >
                <span>Instagram · @03ajans</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#6f6d68]">
          <p>© 2026 03Ajans Kreatif Prodüksiyon. Tüm hakları saklıdır.</p>
          <div className="flex items-center gap-6">
            <Link href="/gizlilik-politikasi" className="hover:text-[#f4f2ec] transition-colors">
              Gizlilik Politikası ve KVKK
            </Link>
            <a href="/sitemap.xml" target="_blank" rel="noopener noreferrer" className="hover:text-[#f4f2ec] transition-colors">
              Site Haritası
            </a>
          </div>
        </div>
      </div>

      {/* Monumental Creative-House Floor Wordmark */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-t border-white/[0.06] select-none px-4 pt-4 pb-6"
      >
        <p className="font-display font-extrabold tracking-[-0.06em] leading-[0.82] text-[17.5vw] text-stroke-light-subtle text-center whitespace-nowrap">
          03AJANS<span className="text-[#cc1d1d]" style={{ WebkitTextStroke: 0 }}>.</span>
        </p>
      </div>
    </footer>
  );
}