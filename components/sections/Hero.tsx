"use client";

import { motion, useScroll, useTransform } from "motion/react";
import dynamic from "next/dynamic";
import { ArrowDown } from "lucide-react";
import { useRef } from "react";

import { scrollToSection } from "@/components/layout/SmoothScrollProvider";
import { TextReveal } from "@/components/motion/TextReveal";
import { HeroChevrons } from "@/components/sections/HeroChevrons";
import { ProfilePortrait } from "@/components/sections/ProfilePortrait";
import { TechStrip } from "@/components/sections/TechStrip";
import { SceneFallback } from "@/components/three/SceneFallback";
import { profile } from "@/data/resume";

/* ssr:false keeps three.js out of the server bundle entirely. The CSS fallback
   renders during load so the hero is never a blank rectangle. */
const HeroScene = dynamic(
  () => import("@/components/three/HeroScene").then((m) => m.HeroScene),
  { ssr: false, loading: () => <SceneFallback /> },
);

export function Hero() {
  const ref = useRef<HTMLElement>(null);

  // Content drifts up and fades as the hero leaves — the 3D layer stays put,
  // so the two planes separate and the section gains depth on scroll.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={ref}
      id="hero"
      // items-start, not items-center: centring splits the leftover viewport
      // height evenly above and below, which opened a gap under the nav that
      // grew with window height. Anchoring to the top pins that gap at exactly
      // `pt`. The scroll cue and TechStrip are absolute, so neither moves.
      //
      // pt clears the fixed header (~109px) *plus* the portrait head, which
      // overflows ~0.105x its column width above the flow box and so reserves
      // no space of its own — 160 - 37 = 123px, clear. It is the floor, not a
      // preference. pb clears the TechStrip band, taller on phones where it wraps.
      className="relative flex min-h-[100svh] items-start overflow-hidden pt-40 pb-28 sm:pb-24"
    >
      {/* z-0, not -z-10: a negative z-index would place the canvas behind the
          body's opaque background and it would never be visible. */}
      <div className="absolute inset-0 z-0">
        <HeroScene />
      </div>

      {/* z-[1]: above the canvas, below every piece of content. Takes the
          section ref because a pointer-events-none layer cannot track the
          cursor itself. */}
      <HeroChevrons containerRef={ref} />

      <motion.div
        style={{ y, opacity }}
        className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20"
      >
        {/* Copy */}
        <div className="order-2 lg:order-1">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="glass mb-7 inline-flex items-center gap-2.5 rounded-full py-1.5 pr-4 pl-2"
          >
            <span className="relative flex size-2">
              {/* The ping only scales-and-fades a ring; the core's shadow is
                  what actually reads as a glow, and it survives
                  prefers-reduced-motion where the ping does not. */}
              <span className="bg-ember-400 absolute inline-flex size-full animate-ping rounded-full opacity-70" />
              <span className="bg-ember-400 relative inline-flex size-2 rounded-full shadow-[0_0_8px_2px_rgba(232,125,92,0.75)]" />
            </span>
            <span className="text-silver-300 text-xs tracking-wide">
              Available for new work
            </span>
          </motion.div>

          <TextReveal
            as="h1"
            text={profile.fullName}
            // Sized to keep the full name on one line. Two rules are needed
            // because the constraint changes at lg: below it the name spans the
            // viewport, above it it's confined to a ~580px column beside the
            // photo. 1024px is the tightest point, where the two-column split
            // has kicked in but the container hasn't hit its 1152px max yet.
            //
            // The ceilings were 3.25rem/4.3vw when Geist set the headings, a
            // figure measured against that face. Montserrat is appreciably
            // wider, so they are cut ~14% to buy back the difference — an
            // estimate, not a measurement. If the name wraps, lower them.
            className="text-metal font-display text-[clamp(1.15rem,6.4vw,2.8rem)] leading-[1.05] font-bold tracking-[-0.03em] lg:text-[min(2.8rem,3.7vw)]"
          />

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mt-6 flex items-center gap-4"
          >
            {/* Solid, not the shared `rule-x` — that one fades to transparent
                at both ends at 14% white, which is too faint to read as an
                accent here. Its three other consumers still want that.

                Bleeds off the left edge of the window like the Contact eyebrow.
                The negative margin and width cancel out (-50vw + 50vw + w), so
                the rule's right end and the gap to the title are exactly where
                they were and the flex row's layout is untouched — only the left
                end moves, out past the mx-auto container whose gutter varies
                with viewport width. The hero's overflow-hidden clips it. */}
            <span className="-ml-[50vw] h-px w-[calc(50vw+2.5rem)] shrink-0 bg-white sm:w-[calc(50vw+4rem)]" />
            {/* Geist Mono is monospace, so this string's width is exactly
                24 glyphs x (0.6em + tracking) — predictable, and unforgiving.
                The 2.2vw middle term exists for the 1024px breakpoint, where
                the copy column is 506px and the rule plus gap take 80 of it;
                a flat 1.6rem would clear that by only ~8px. */}
            <p className="text-ember-500 font-mono text-[clamp(0.9rem,2.2vw,1.6rem)] leading-tight font-semibold tracking-[0.08em] uppercase">
              {profile.title}
            </p>
          </motion.div>

          {/* Both lines share one wrapper so they fade in together rather than
              becoming two separate animations. */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.62, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="mt-7 max-w-xl"
          >
            <p className="text-silver-200 text-lg leading-relaxed sm:text-xl">
              {profile.tagline}
            </p>
            <p className="text-silver-400 mt-2 text-base leading-relaxed">
              {profile.taglineSupport}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            {/* rounded-none is explicit, not just `rounded-full` dropped, so
                the square corner survives any future base style. */}
            <button
              onClick={() => scrollToSection("#work")}
              className="bg-ember-500 hover:bg-ember-600 inline-flex items-center rounded-none px-6 py-3 text-sm font-semibold text-white transition-colors duration-300"
            >
              View Projects
            </button>

            <a
              href={profile.resume}
              download
              className="border-ember-500 hover:bg-ember-500/10 inline-flex items-center rounded-none border px-6 py-3 text-sm font-medium text-white transition-colors duration-300"
            >
              Download CV
            </a>
          </motion.div>
        </div>

        {/* Portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, filter: "blur(14px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ delay: 0.25, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          // The whole portrait scales off this one width — the card is an
          // aspect ratio of it, `mt-[14%]` a percentage of it, the subject
          // `h-[122%]` of the card. The svh half keeps the hero (and so the
          // TechStrip pinned to its bottom) inside the viewport on short
          // windows; the rem half stops it ballooning on tall monitors.
          className="order-1 mx-auto w-full max-w-[230px] sm:max-w-[320px] lg:order-2 lg:max-w-[min(22rem,42svh)]"
        >
          <ProfilePortrait />
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.button
        onClick={() => scrollToSection("#about")}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 0.8 }}
        style={{ opacity }}
        // Hidden on mobile, where it would sit on top of the CTA buttons.
        // bottom clears the TechStrip band below it.
        className="text-silver-500 hover:text-silver-200 absolute inset-x-0 bottom-[4.5rem] z-10 mx-auto hidden w-fit flex-col items-center gap-2 transition-colors sm:flex"
        aria-label="Scroll to about section"
      >
        <span className="text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="size-4" />
        </motion.span>
      </motion.button>

      {/* Stack divider — a sibling of the parallax wrapper above, so it holds
          its place while the hero copy drifts up and fades. */}
      <TechStrip />
    </section>
  );
}
