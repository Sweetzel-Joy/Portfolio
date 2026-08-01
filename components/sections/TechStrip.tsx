"use client";

import { motion } from "motion/react";

import { heroStack } from "@/data/resume";
import { cn } from "@/lib/utils";

/**
 * Full-bleed band of stack labels, used twice: pinned to the bottom of the hero
 * as the divider into the next section, and again in flow closing the footer.
 *
 * Pinned (the hero): absolute rather than in flow, because the hero centres its
 * content and a second flow child would knock that centring off. Must stay a
 * sibling of the hero's parallax wrapper — that wrapper drives `opacity` from
 * scroll, and a divider that dissolves as you scroll past it defeats the point.
 *
 * Unpinned (the footer): an ordinary block, and no entrance animation — the
 * pinned timing below is choreographed against the hero's intro, which means
 * nothing several screens down where it would play offscreen anyway.
 *
 * Hand-rolled surface instead of the `glass` utility: `glass` borders all four
 * sides and casts a drop shadow, neither of which a full-width band wants.
 */
export function TechStrip({ pinned = true }: { pinned?: boolean }) {
  return (
    <motion.div
      initial={pinned ? { opacity: 0, y: 12 } : false}
      animate={{ opacity: 1, y: 0 }}
      // Lands after the CTA row (0.75) and before the scroll cue (1.3).
      transition={{ delay: 0.95, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "border-t border-white/8 bg-white/[0.025] backdrop-blur-xl",
        pinned && "absolute inset-x-0 bottom-0 z-20",
      )}
    >
      <ul
        aria-label="Core technologies"
        className={[
          "mx-auto flex max-w-6xl px-5 py-3.5 sm:px-8 sm:py-4",
          // Phone: wraps onto centred rows.
          "flex-wrap justify-center gap-x-3.5 gap-y-2",
          // sm+: one row of equal-width cells, so `divide-x` lands the hairlines
          // exactly midway between labels rather than hard against them.
          "sm:flex-nowrap sm:gap-0 sm:divide-x sm:divide-white/8",
        ].join(" ")}
      >
        {heroStack.map((tech) => (
          <li key={tech} className="sm:flex-1 sm:text-center">
            <span className="text-silver-500 hover:text-silver-200 text-[11px] tracking-[0.08em] whitespace-nowrap transition-colors duration-300 sm:text-xs">
              {tech}
            </span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
