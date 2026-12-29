"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ArrowUpRight } from "lucide-react";

export interface DirectoryItem {
  slug: string;
  href: string;
  title: string;
  lead: string;
  meta: string;
  previewSrc: string;
}

/**
 * Interactive Awwwards Oversized Editorial Directory.
 * Full-width hairline architectural rows with GSAP quickTo pointer-following frameless
 * preview plate on desktop, crisp serif numerals, and bold contrast inversion on hover.
 */
export function EditorialDirectoryList({ items }: { items: DirectoryItem[] }) {
  const [active, setActive] = useState<DirectoryItem | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const xToRef = useRef<((v: number) => void) | null>(null);
  const yToRef = useRef<((v: number) => void) | null>(null);

  useEffect(() => {
    const el = previewRef.current;
    if (!el) return;
    xToRef.current = gsap.quickTo(el, "x", { duration: 0.4, ease: "power3.out" });
    yToRef.current = gsap.quickTo(el, "y", { duration: 0.4, ease: "power3.out" });
  }, []);

  function onPointerMove(e: React.PointerEvent) {
    xToRef.current?.(e.clientX + 28);
    yToRef.current?.(e.clientY - 150);
  }

  return (
    <div
      onPointerMove={onPointerMove}
      onPointerLeave={() => setActive(null)}
      className="relative border-t border-white/14 divide-y divide-white/14"
    >
      {items.map((item, idx) => (
        <Link
          key={item.slug}
          href={item.href}
          onMouseEnter={() => setActive(item)}
          onFocus={() => setActive(item)}
          data-cursor-label="Keşfet"
          className="group py-9 sm:py-12 px-2 hover:px-6 hover:bg-[#f2efe8] hover:text-[#09090b] transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 gap-5 items-baseline"
        >
          <div className="lg:col-span-6 flex items-baseline gap-5">
            <span className="font-serif italic text-2xl sm:text-3xl text-[#cc1d1d] shrink-0">
              {String(idx + 1).padStart(2, "0")}.
            </span>
            <h2 className="font-display text-2xl sm:text-4xl lg:text-[44px] font-bold tracking-[-0.03em] leading-[1.04]">
              {item.title}
            </h2>
          </div>

          <div className="lg:col-span-4 space-y-2">
            <p className="text-sm opacity-75 leading-relaxed line-clamp-2">{item.lead}</p>
            <p className="text-[11px] tracking-[0.16em] uppercase opacity-55">{item.meta}</p>
          </div>

          <div className="lg:col-span-2 flex lg:justify-end items-center gap-2 text-xs tracking-[0.18em] uppercase">
            <span className="opacity-70 group-hover:opacity-100">İncele</span>
            <ArrowUpRight className="w-5 h-5 text-[#cc1d1d] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </div>
        </Link>
      ))}

      {/* Floating Desktop Artwork Preview Plate */}
      <div
        ref={previewRef}
        aria-hidden="true"
        className={`hidden lg:block pointer-events-none fixed left-0 top-0 z-40 w-[248px] aspect-[4/5] overflow-hidden bg-[#0e0e12] shadow-[0_32px_84px_rgba(0,0,0,0.85)] transition-opacity duration-300 ${
          active ? "opacity-100" : "opacity-0"
        }`}
      >
        {active ? (
          <Image
            src={active.previewSrc}
            alt=""
            fill
            sizes="248px"
            className="object-cover"
          />
        ) : null}
      </div>
    </div>
  );
}