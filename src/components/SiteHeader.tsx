"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "Ana Sayfa", numeral: "I" },
  { href: "/hakkimizda", label: "Hakkımızda", numeral: "II" },
  { href: "/portfolyo", label: "Portfolyo", numeral: "III" },
  { href: "/iletisim", label: "İletişim", numeral: "IV" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Hidden 3-click trigger on 03 Ajans logo to open Admin Password Screen
  const clickTimestampsRef = useRef<number[]>([]);
  const navTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    return () => {
      if (navTimerRef.current) clearTimeout(navTimerRef.current);
    };
  }, []);

  function handleLogoClick(e: React.MouseEvent<HTMLAnchorElement>) {
    e.preventDefault();
    const now = Date.now();
    const recent = clickTimestampsRef.current.filter((t) => now - t < 1100);
    recent.push(now);
    clickTimestampsRef.current = recent;

    if (navTimerRef.current) {
      clearTimeout(navTimerRef.current);
      navTimerRef.current = null;
    }

    if (recent.length >= 3) {
      clickTimestampsRef.current = [];
      router.push("/admin");
      return;
    }

    navTimerRef.current = setTimeout(() => {
      clickTimestampsRef.current = [];
      if (pathname !== "/") {
        router.push("/");
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }, 340);
  }

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
        scrolled
          ? "bg-[#060608]/86 backdrop-blur-md border-b border-white/[0.08]"
          : "bg-gradient-to-b from-[#060608]/80 via-[#060608]/25 to-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-[1520px] mx-auto px-6 sm:px-10 h-20 flex items-center justify-between">
        <a
          href="/"
          onClick={handleLogoClick}
          className="group relative flex items-center select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#cc1d1d]"
          aria-label="03Ajans Ana Sayfa"
        >
          <Image
            src="/media/images/weblogo.webp"
            alt="03Ajans"
            width={156}
            height={30}
            priority
            className="h-6 sm:h-7 w-auto object-contain transition-opacity duration-300 group-hover:opacity-80"
          />
        </a>

        <nav aria-label="Ana menü" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`group relative py-1 text-[13px] tracking-[0.14em] uppercase transition-colors duration-300 ${
                  active ? "text-[#f4f2ec]" : "text-[#a8a6a0] hover:text-[#f4f2ec]"
                }`}
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-1 h-[1.5px] bg-[#cc1d1d] origin-left transition-transform duration-300 ${
                    active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center">
          <Link
            href="/iletisim"
            data-magnetic="0.2"
            data-cursor-label="Başlat"
            className="editorial-link text-[13px] tracking-[0.14em] uppercase text-[#f4f2ec] hover:text-white transition-colors"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#cc1d1d]" />
            <span>Proje Başlat</span>
            <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.6} />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Menüyü kapat" : "Menüyü aç"}
          className="md:hidden inline-flex items-center justify-center w-10 h-10 text-[#f4f2ec]"
        >
          {menuOpen ? <X className="w-5 h-5" strokeWidth={1.5} /> : <Menu className="w-5 h-5" strokeWidth={1.5} />}
        </button>
      </div>

      {/* Fullscreen Editorial Mobile Curtain Menu */}
      {menuOpen ? (
        <div className="md:hidden fixed inset-x-0 top-20 bottom-0 bg-[#060608]/98 backdrop-blur-lg px-6 pt-10 pb-12 flex flex-col justify-between border-t border-white/10">
          <nav className="flex flex-col">
            {NAV_LINKS.map((item) => {
              const active =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`py-5 border-b border-white/10 flex items-baseline justify-between ${
                    active ? "text-[#f4f2ec]" : "text-[#a8a6a0]"
                  }`}
                >
                  <span className="font-display text-3xl font-semibold tracking-[-0.02em]">
                    {item.label}
                  </span>
                  <span
                    className={`font-serif italic text-xl ${
                      active ? "text-[#cc1d1d]" : "text-[#6f6d68]"
                    }`}
                  >
                    {item.numeral}
                  </span>
                </Link>
              );
            })}
          </nav>

          <div className="space-y-4">
            <Link
              href="/iletisim"
              className="editorial-link text-sm tracking-[0.14em] uppercase text-[#f4f2ec]"
            >
              <span className="w-2 h-2 rounded-full bg-[#cc1d1d]" />
              <span>Yeni Proje Başlat</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.6} />
            </Link>
            <p className="text-xs text-[#6f6d68]">info@03ajans.com · Afyonkarahisar</p>
          </div>
        </div>
      ) : null}
    </header>
  );
}