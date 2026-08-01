"use client";

import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { scrollToSection } from "@/components/layout/SmoothScrollProvider";
import { navItems, profile } from "@/data/resume";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [active, setActive] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  /* Active-section highlight. An IntersectionObserver with a band across the
     upper-middle of the viewport beats scroll-position maths — it stays correct
     regardless of section heights. */
  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector(item.href))
      .filter((el): el is Element => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(`#${visible.target.id}`);
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0, 0.25, 0.5, 1] },
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The mobile sheet covers the page; let Lenis keep the body from scrolling.
  useEffect(() => {
    if (!open) return;
    const lenis = window.__lenis;
    lenis?.stop();
    document.body.style.overflow = "hidden";
    return () => {
      lenis?.start();
      document.body.style.overflow = "";
    };
  }, [open]);

  const go = (href: string) => {
    setOpen(false);
    // Wait a frame so the sheet's unmount doesn't fight the scroll animation.
    requestAnimationFrame(() => scrollToSection(href));
  };

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          // Opaque from the very top. Without a painted background the hero
          // portrait — whose head is absolutely positioned above its card —
          // reads straight through the bar.
          "bg-void/80 backdrop-blur-xl backdrop-saturate-150",
          scrolled ? "py-3" : "py-6",
        )}
      >
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 sm:px-8">
          <button
            onClick={() => go("#hero")}
            className="group flex items-center gap-2.5"
            aria-label="Back to top"
          >
            {/* Flat fill, not an orange bg-metal: matte is the whole point of
                the difference, and bg-metal exists to look glossy. */}
            <span className="bg-ember-500 grid size-8 place-items-center rounded-none text-[11px] font-bold tracking-tight text-white">
              {profile.initials}
            </span>
            <span className="text-silver-200 hidden text-sm font-medium tracking-tight sm:block">
              {profile.firstName}
            </span>
          </button>

          {/* Desktop pill */}
          <div
            className={cn(
              "hidden items-center gap-1 rounded-full p-1.5 transition-all duration-500 md:flex",
              scrolled ? "glass" : "border border-transparent",
            )}
          >
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => go(item.href)}
                className={cn(
                  "relative rounded-full px-4 py-1.5 text-sm transition-colors duration-300",
                  active === item.href
                    ? "text-silver-50"
                    : "text-silver-400 hover:text-silver-100",
                )}
              >
                {active === item.href && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-full bg-white/8"
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 32,
                    }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            ))}
          </div>

          {/* Last child, and the pill above is `hidden md:flex` — so whichever
              of the two is showing becomes the right-hand end of the row. */}
          <button
            onClick={() => setOpen(true)}
            className="glass text-silver-200 grid size-10 place-items-center rounded-full md:hidden"
            aria-label="Open menu"
          >
            <Menu className="size-4" />
          </button>
        </nav>

        {/* Metal hairline under the header row. The container classes repeat the
            nav's above so the rule's ends stay level with the logo and the last
            nav item at every width. */}
        <div aria-hidden className="mx-auto mt-4 max-w-6xl px-5 sm:px-8">
          <div className="rule-metal" />
        </div>
      </header>

      {/* Mobile sheet */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-void/95 fixed inset-0 z-[70] backdrop-blur-2xl md:hidden"
          >
            <div className="flex items-center justify-end px-5 py-6">
              <button
                onClick={() => setOpen(false)}
                className="glass text-silver-200 grid size-10 place-items-center rounded-full"
                aria-label="Close menu"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="flex flex-col gap-2 px-8 pt-8">
              {navItems.map((item, i) => (
                <motion.button
                  key={item.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 * i + 0.1, duration: 0.5 }}
                  onClick={() => go(item.href)}
                  className="text-silver-100 border-b border-white/6 py-5 text-left font-display text-3xl tracking-tight"
                >
                  {item.label}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
