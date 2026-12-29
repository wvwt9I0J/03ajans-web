"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "Ana Sayfa" },
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/portfolyo", label: "Portfolyo" },
  { href: "/iletisim", label: "İletişim" },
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
    const onScroll = () => setScrolled(window.scrollY > 24);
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

    // Wait briefly so rapid 2nd/3rd click triggers admin instead of immediately navigating home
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
      className={`fixed top-0 inset-x-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled
          ? "bg-[#070709]/88 backdrop-blur-md border-b border-white/10"
          : "bg-gradient-to-b from-[#070709]/85 to-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 h-20 flex items-center justify-between">
        <a
          href="/"
          onClick={handleLogoClick}
          className="group relative flex items-center gap-3 select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#cc1d1d]"
          aria-label="03Ajans Ana Sayfa"
        >
          <Image
            src="/media/images/weblogo.webp"
            alt="03Ajans"
            width={156}
            height={30}
            priority
            className="h-7 w-auto object-contain transition-opacity duration-200 group-hover:opacity-85"
          />
        </a>

        <nav aria-label="Ana menü" className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-4 py-2 text-[15px] font-medium transition-colors duration-200 ${
                  active ? "text-[#f4f3ef]" : "text-[#a1a1aa] hover:text-[#f4f3ef]"
                }`}
              >
                {item.label}
                {active ? (
                  <span
                    aria-hidden="true"
                    className="absolute left-4 right-4 -bottom-0.5 h-[1.5px] bg-[#cc1d1d]"
                  />
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <Link
            href="/iletisim"
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium bg-[#f4f3ef] text-[#070709] rounded-md transition-colors duration-200 hover:bg-white"
          >
            <span>Proje Başlat</span>
            <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Menüyü kapat" : "Menüyü aç"}
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-white/15 text-[#f4f3ef]"
        >
          {menuOpen ? <X className="w-5 h-5" strokeWidth={1.5} /> : <Menu className="w-5 h-5" strokeWidth={1.5} />}
        </button>
      </div>

      {menuOpen ? (
        <div className="md:hidden bg-[#0a0a0d] border-b border-white/10 px-6 pb-6 pt-2">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`py-3 text-lg font-medium border-b border-white/8 flex items-center justify-between ${
                    active ? "text-white" : "text-[#a1a1aa]"
                  }`}
                >
                  <span>{item.label}</span>
                  {active ? <span className="w-2 h-2 rounded-full bg-[#cc1d1d]" /> : null}
                </Link>
              );
            })}
            <Link
              href="/iletisim"
              className="mt-4 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-md bg-[#f4f3ef] text-[#070709] font-medium"
            >
              <span>Proje Başlat</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}