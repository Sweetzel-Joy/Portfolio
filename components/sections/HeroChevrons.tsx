"use client";

import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useEffect, type RefObject } from "react";

/**
 * An outlined `</>` drifting behind the hero copy, set as one glyph.
 *
 * Sits at z-[1]: above the three.js canvas (z-0), below the copy grid, scroll
 * cue and TechStrip (z-10/z-20). `pointer-events-none` is load-bearing — the
 * layer spans the whole hero, so without it every CTA and nav click in that
 * area would land here instead.
 *
 * That is also why the cursor is tracked on the *section* rather than on the
 * chevrons: an element that ignores the pointer can never be hovered itself.
 *
 * Cursor position drives MotionValues, never state. `mousemove` fires at
 * pointer rate, and routing that through useState would re-render the hero
 * subtree on every event; MotionValues write straight to the DOM instead.
 */

/* All three glyphs share one 238x120 box, so they are guaranteed the same
   scale and drift as a single symbol. Each is a hollow band — outer edge to
   the tip, back along the inner edge — laid out left to right with 16 units
   between them: `<` spans 8-80, `/` 96-142, `>` 158-230.

   The `<` is mirrored in its own coordinates rather than with scaleX. A
   transform on the element would fight the one Motion writes to drive the
   drift, and flipping the whole box would reverse the glyph order to `>/<`. */
const TAG_OPEN_PATH = "M80 6 L8 60 L80 114 L80 88 L42 60 L80 32 Z";
const TAG_SLASH_PATH = "M96 114 L128 6 L142 6 L110 114 Z";
const TAG_CLOSE_PATH = "M158 6 L230 60 L158 114 L158 88 L196 60 L158 32 Z";

const SPRING = { stiffness: 90, damping: 22, mass: 0.6 };

export function HeroChevrons({
  containerRef,
}: {
  containerRef: RefObject<HTMLElement | null>;
}) {
  // -0.5 .. 0.5 across the hero, on both axes.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const active = useMotionValue(0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    // Same guard SmoothScrollProvider uses. The global reduced-motion rule in
    // globals.css only neutralises CSS animation — it would do nothing about
    // JS-driven motion values, so the opt-out has to happen here.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      mx.set((e.clientX - r.left) / r.width - 0.5);
      my.set((e.clientY - r.top) / r.height - 0.5);
    };
    const onEnter = () => active.set(1);
    const onLeave = () => {
      active.set(0);
      mx.set(0);
      my.set(0);
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseenter", onEnter);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseenter", onEnter);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, [containerRef, mx, my, active]);

  // Counter to the cursor, so the symbol reads as sitting deep behind the copy
  // rather than tracking the pointer.
  const driftX = useSpring(useTransform(mx, [-0.5, 0.5], [26, -26]), SPRING);
  const driftY = useSpring(useTransform(my, [-0.5, 0.5], [20, -20]), SPRING);

  const opacity = useSpring(useTransform(active, [0, 1], [0.16, 0.32]), SPRING);

  return (
    <motion.div
      aria-hidden
      style={{ opacity }}
      // Hidden below md: the hero stacks on phones and a large shape behind
      // body copy costs legibility for pure decoration.
      className="text-ember-500 pointer-events-none absolute inset-0 z-[1] hidden md:block"
    >
      <motion.svg
        viewBox="0 0 238 120"
        fill="none"
        style={{ x: driftX, y: driftY }}
        // The box is 238 wide against the pair's previous 150, so the width
        // clamp scales by that same 1.59 to hold the glyphs at their current
        // size. 37%: the `>` sits ~66% into this box, which lands it where it
        // already was, with `<` and `/` filling the space to its left.
        className="absolute top-[38%] left-[37%] w-[clamp(170px,19vw,320px)]"
      >
        <path
          d={TAG_OPEN_PATH}
          stroke="currentColor"
          strokeWidth={3}
          strokeLinejoin="round"
        />
        <path
          d={TAG_SLASH_PATH}
          stroke="currentColor"
          strokeWidth={3}
          strokeLinejoin="round"
        />
        <path
          d={TAG_CLOSE_PATH}
          stroke="currentColor"
          strokeWidth={3}
          strokeLinejoin="round"
        />
      </motion.svg>
    </motion.div>
  );
}
