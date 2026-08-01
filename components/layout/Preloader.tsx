"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

import { profile } from "@/data/resume";

/** The fade-out to the page once the hold is over. */
const FADE_MS = 600;

/** Long enough to read the name and let the intro animations settle — the last
    of them lands at ~1.1s — rather than flicker past. The progress bar below
    fills over exactly this span. */
const MIN_MS = 2500;

/** Hard ceiling. Without it a stalled asset leaves the visitor stuck behind an
    opaque overlay with no way through. Must stay clear of MIN_MS: at the same
    value it would fire alongside the floor and race it. */
const MAX_MS = 4500;

/**
 * Intro overlay: the name and title, then a fade to the portfolio.
 *
 * Renders on the server so the visitor never sees a flash of the page before it
 * covers up. Plays on every load — there is no once-per-session gate.
 */
export function Preloader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const start = performance.now();
    let minTimer: ReturnType<typeof setTimeout>;
    let done = false;

    const finish = () => {
      if (done) return;
      done = true;
      setVisible(false);
    };

    // Hold until the page has actually loaded, but never for less than MIN_MS
    // measured from mount — so a warm cache still gets a beat to read it.
    const schedule = () => {
      minTimer = setTimeout(finish, Math.max(0, MIN_MS - (performance.now() - start)));
    };

    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });

    const capTimer = setTimeout(finish, MAX_MS);

    return () => {
      clearTimeout(minTimer);
      clearTimeout(capTimer);
      window.removeEventListener("load", schedule);
    };
  }, []);

  /* Both locks are needed: SmoothScrollProvider skips Lenis entirely for
     reduced-motion users, so stopping Lenis alone does nothing for them, while
     the body lock alone would leave Lenis still scrolling for everyone else. */
  useEffect(() => {
    if (!visible) return;

    window.__lenis?.stop();
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
      window.__lenis?.start();
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-label="Loading"
          exit={{ opacity: 0 }}
          transition={{ duration: FADE_MS / 1000, ease: [0.16, 1, 0.3, 1] }}
          // z-90 sits above the navbar (z-50) but below the .grain overlay
          // (z-100), so the film grain covers the loader too rather than
          // appearing only once the site is revealed.
          className="bg-void fixed inset-0 z-[90] grid place-items-center"
        >
          {/* Same faint bloom the sections use, to tie the intro to the site. */}
          <div className="glow-radial pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[min(90vw,900px)] -translate-x-1/2 -translate-y-1/2 opacity-40 blur-3xl" />

          <div className="relative flex flex-col items-center px-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              // The hero's own h1 treatment — brushed-metal gradient,
              // Montserrat bold, tight tracking, sentence case — so the intro
              // resolves into the same name the page opens with.
              //
              // Sized smaller than the hero's clamp: this line sits in a
              // centred column with no second column to share the width, and
              // the 22 characters run ~11.4em at this tracking. No
              // whitespace-nowrap — if it ever overruns, wrapping at a space
              // beats horizontal scroll.
              className="text-metal font-display text-center text-[clamp(1.5rem,5.5vw,2.75rem)] leading-[1.05] font-bold tracking-[-0.03em]"
            >
              {profile.fullName}
            </motion.div>

            <motion.span
              aria-hidden
              initial={{ opacity: 0, scaleX: 0.4 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="rule-x mt-8 block w-[min(70vw,420px)]"
            />

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-silver-400 mt-6 text-center text-[11px] tracking-[0.28em] uppercase"
            >
              {profile.title}
            </motion.p>

            {/* Fills over exactly MIN_MS, so on a warm load it completes as
                the overlay starts to fade. Linear, not eased — a progress
                indicator that slows near the end reads as stalling. Narrower
                than the rule above so the two don't read as one doubled
                divider. */}
            <div
              aria-hidden
              className="mt-10 h-0.5 w-[min(60vw,240px)] overflow-hidden rounded-full bg-white/10"
            >
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: MIN_MS / 1000, ease: "linear" }}
                className="bg-ember-400 block h-full origin-left rounded-full"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
