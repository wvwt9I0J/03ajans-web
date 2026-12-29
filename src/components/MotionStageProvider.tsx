"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function MotionStageProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorLabelRef = useRef<HTMLSpanElement>(null);
  const lenisRef = useRef<Lenis | null>(null);

  // Initialize sole Lenis smooth-scroll engine synced to GSAP ticker
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.92,
      anchors: true,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);

    return () => {
      window.removeEventListener("load", onLoad);
      gsap.ticker.remove(onTick);
      lenis.off("scroll", ScrollTrigger.update);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Luxury editorial cursor (delegated, fine-pointer only, zero rebind bugs)
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (reduceMotion || coarse) return;

    const cursor = cursorRef.current;
    const labelEl = cursorLabelRef.current;
    if (!cursor || !labelEl) return;

    gsap.set(cursor, { autoAlpha: 0, x: -100, y: -100 });
    const xTo = gsap.quickTo(cursor, "x", { duration: 0.28, ease: "power3.out" });
    const yTo = gsap.quickTo(cursor, "y", { duration: 0.28, ease: "power3.out" });

    let revealed = false;

    const onMove = (e: PointerEvent) => {
      if (!revealed) {
        revealed = true;
        gsap.to(cursor, { autoAlpha: 1, duration: 0.35, ease: "power3.out" });
      }
      xTo(e.clientX);
      yTo(e.clientY);
    };

    const onLeaveWindow = () => {
      revealed = false;
      gsap.to(cursor, { autoAlpha: 0, duration: 0.25 });
    };

    const onPointerOver = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      const labeled = target?.closest<HTMLElement>("[data-cursor-label]");
      const interactive = target?.closest<HTMLElement>("a, button, input, select, textarea");

      if (labeled && labeled.dataset.cursorLabel) {
        labelEl.textContent = labeled.dataset.cursorLabel;
        gsap.to(cursor, {
          width: 84,
          height: 84,
          duration: 0.35,
          ease: "power3.out",
        });
        gsap.to(labelEl, { autoAlpha: 1, scale: 1, duration: 0.25 });
      } else if (interactive) {
        labelEl.textContent = "";
        gsap.to(cursor, {
          width: 34,
          height: 34,
          duration: 0.3,
          ease: "power3.out",
        });
        gsap.to(labelEl, { autoAlpha: 0, scale: 0.85, duration: 0.2 });
      } else {
        labelEl.textContent = "";
        gsap.to(cursor, {
          width: 12,
          height: 12,
          duration: 0.3,
          ease: "power3.out",
        });
        gsap.to(labelEl, { autoAlpha: 0, scale: 0.85, duration: 0.2 });
      }
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onPointerOver, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeaveWindow);

    return () => {
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onPointerOver);
      document.documentElement.removeEventListener("pointerleave", onLeaveWindow);
    };
  }, []);

  // Reset scroll to top cleanly on every route navigation (syncing Lenis + native window + hash anchors)
  useEffect(() => {
    const hash = window.location.hash;
    const resetTop = () => {
      if (lenisRef.current) {
        lenisRef.current.stop();
        lenisRef.current.scrollTo(0, { immediate: true, force: true });
        lenisRef.current.start();
      }
      window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    };

    if (hash) {
      const targetId = decodeURIComponent(hash.slice(1));
      const jumpToAnchor = () => {
        const el = document.getElementById(targetId);
        if (el) {
          if (lenisRef.current) {
            lenisRef.current.scrollTo(el, { immediate: true, offset: -120 });
          } else {
            el.scrollIntoView({ behavior: "auto" });
          }
        } else {
          resetTop();
        }
      };
      const t = window.setTimeout(jumpToAnchor, 60);
      return () => window.clearTimeout(t);
    }

    resetTop();
    const raf1 = requestAnimationFrame(() => {
      resetTop();
      ScrollTrigger.refresh();
    });
    const t2 = window.setTimeout(() => {
      if (!window.location.hash && window.scrollY > 4) {
        resetTop();
      }
      ScrollTrigger.refresh();
    }, 120);

    return () => {
      cancelAnimationFrame(raf1);
      window.clearTimeout(t2);
    };
  }, [pathname]);

  // Route-scoped GSAP scroll choreography (reveals, image curtains, parallax, magnetic buttons)
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (reduceMotion) return;

    const cleanups: (() => void)[] = [];

    const ctx = gsap.context(() => {
      // 1. Editorial text & block reveals
      gsap.utils.toArray<HTMLElement>("[data-reveal-up]").forEach((el) => {
        const delay = Number(el.dataset.revealDelay || 0);
        gsap.from(el, {
          y: 34,
          autoAlpha: 0,
          duration: 0.95,
          delay,
          ease: "power4.out",
          clearProps: "transform,opacity,visibility",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
        });
      });

      // 2. Staggered reveal groups
      gsap.utils.toArray<HTMLElement>("[data-reveal-group]").forEach((group) => {
        const items = group.querySelectorAll<HTMLElement>("[data-reveal-item]");
        if (!items.length) return;
        gsap.from(items, {
          y: 36,
          autoAlpha: 0,
          duration: 0.9,
          stagger: 0.08,
          ease: "power4.out",
          clearProps: "transform,opacity,visibility",
          scrollTrigger: {
            trigger: group,
            start: "top 86%",
            once: true,
          },
        });
      });

      // 3. Cinema curtain image reveals
      gsap.utils.toArray<HTMLElement>("[data-image-curtain]").forEach((figure) => {
        const media = figure.querySelector<HTMLElement>("img, video");
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: figure,
            start: "top 88%",
            once: true,
          },
        });

        tl.from(figure, {
          clipPath: "inset(16% 0% 0% 0%)",
          duration: 1.05,
          ease: "power4.out",
          clearProps: "clipPath",
        });

        if (media) {
          tl.from(
            media,
            {
              scale: 1.08,
              duration: 1.2,
              ease: "power4.out",
              clearProps: "transform",
            },
            0
          );
        }
      });

      // 4. Subtle depth parallax layers
      gsap.utils.toArray<HTMLElement>("[data-parallax-y]").forEach((el) => {
        const delta = Number(el.dataset.parallaxY || 44);
        const section = el.closest("[data-parallax-section]") || el;
        gsap.fromTo(
          el,
          { y: -delta * 0.5 },
          {
            y: delta * 0.5,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.1,
              invalidateOnRefresh: true,
            },
          }
        );
      });

      // 5. Magnetic hover controls (fine pointers only)
      if (!coarse) {
        gsap.utils.toArray<HTMLElement>("[data-magnetic]").forEach((el) => {
          const strength = Number(el.dataset.magnetic || 0.22);
          const xTo = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3.out" });
          const yTo = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3.out" });

          const onMove = (ev: PointerEvent) => {
            const rect = el.getBoundingClientRect();
            const dx = (ev.clientX - rect.left - rect.width / 2) * strength;
            const dy = (ev.clientY - rect.top - rect.height / 2) * strength;
            xTo(dx);
            yTo(dy);
          };

          const onLeave = () => {
            xTo(0);
            yTo(0);
          };

          el.addEventListener("pointermove", onMove);
          el.addEventListener("pointerleave", onLeave);
          cleanups.push(() => {
            el.removeEventListener("pointermove", onMove);
            el.removeEventListener("pointerleave", onLeave);
          });
        });
      }
    });

    const refreshId = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 180);

    return () => {
      window.clearTimeout(refreshId);
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, [pathname]);

  return (
    <>
      {children}
      <div
        ref={cursorRef}
        aria-hidden="true"
        className="editorial-cursor hidden md:flex items-center justify-center w-3 h-3 rounded-full bg-[#f4f2ec] text-[#060608] mix-blend-difference opacity-0"
      >
        <span
          ref={cursorLabelRef}
          className="text-[11px] font-serif italic tracking-[0.04em] opacity-0 select-none whitespace-nowrap"
        />
      </div>
    </>
  );
}