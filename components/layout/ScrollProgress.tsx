"use client";

import { motion, useScroll, useSpring } from "motion/react";

/** Hairline silver bar across the top tracking document progress. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  // Spring-smoothed so the bar glides instead of snapping frame to frame.
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="bg-metal fixed inset-x-0 top-0 z-[60] h-px origin-left"
    />
  );
}
