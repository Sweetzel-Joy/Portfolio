"use client";

import Lenis from "lenis";
import { useEffect } from "react";

import { setScrollState } from "@/lib/scroll-store";

/**
 * Owns the single Lenis instance and its RAF loop.
 *
 * Exposes the instance on window.__lenis so anchor navigation and "back to top"
 * can call scrollTo without threading a context through every component — with
 * one instance for the app's lifetime, a context provider would buy nothing.
 */
declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    // Respect the OS setting: no scroll hijacking for reduced-motion users.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.15,
      // Exponential ease-out — decelerates hard at the end, which is what reads
      // as "weighted" rather than floaty.
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      // Native touch scrolling stays untouched; hijacking it feels broken.
      touchMultiplier: 1.6,
      wheelMultiplier: 1,
    });

    window.__lenis = lenis;

    lenis.on("scroll", ({ scroll, progress, velocity }) => {
      setScrollState({ offset: scroll, progress, velocity });
    });

    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      delete window.__lenis;
    };
  }, []);

  return <>{children}</>;
}

/** Smooth-scrolls to a selector, falling back to native when Lenis is off. */
export function scrollToSection(hash: string) {
  const target = document.querySelector<HTMLElement>(hash);
  if (!target) return;

  const doc = document.documentElement;
  const top = target.getBoundingClientRect().top + window.scrollY;

  // A section that runs to the very end of the page — the contact footer, which
  // the TechStrip band closes — is taller than the viewport, so aligning its top
  // leaves that band below the fold. Landing at the page end frames the whole
  // thing instead. Every other section still aligns to its top.
  //
  // Derived rather than hard-coded to #contact: "ends the page" is the actual
  // reason the framing is wrong, so this keeps working if sections are reordered
  // and stops applying to Contact if anything is ever added below it.
  const endsThePage = top + target.offsetHeight >= doc.scrollHeight - 2;
  const destination = endsThePage
    ? doc.scrollHeight - window.innerHeight
    : top - 8;

  if (window.__lenis) {
    window.__lenis.scrollTo(destination);
  } else {
    window.scrollTo({ top: destination, behavior: "smooth" });
  }
}

export function scrollToTop() {
  if (window.__lenis) {
    window.__lenis.scrollTo(0);
  } else {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}
