"use client";

import Image from "next/image";
import { Mail } from "lucide-react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useState } from "react";

import { GithubMark } from "@/components/icons/GithubMark";
import { LinkedinMark } from "@/components/icons/LinkedinMark";
import { heroBadges, profile } from "@/data/resume";
import { cn } from "@/lib/utils";

/**
 * The hero portrait: a cutout subject standing against a glowing ember ring.
 *
 * Layer order, back to front:
 *
 *   1. a warm radial bloom
 *   2. the ring — a crisp circle over a blurred copy of itself for the glow
 *   3. the subject, bottom-anchored and taller than the stage so the head
 *      clears the ring's upper arc
 *   4. floating glass badges, pushed forward in Z so the cursor tilt gives
 *      them real parallax against the subject
 *
 * The stage paints no card, but it keeps `aspect-[9/10]`: the hero's entire
 * sizing chain runs off that ratio — Hero caps this column at
 * `min(22rem,42svh)` and its padding is tuned to the resulting height — so the
 * ratio is load-bearing even though nothing draws its edges.
 *
 * Degrades in three steps: ring composition -> framed photo -> monogram, so
 * nothing breaks while `public/profile-cutout.png` is missing.
 */
export function ProfilePortrait({
  className,
  showBadges = true,
}: {
  className?: string;
  /** Off in About, which wants the bare portrait; the hero keeps them. */
  showBadges?: boolean;
}) {
  const [cutoutFailed, setCutoutFailed] = useState(false);
  const [photoFailed, setPhotoFailed] = useState(false);

  // Cursor-tracked tilt. Springs keep it from twitching.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], ["7deg", "-7deg"]), {
    stiffness: 150,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], ["-7deg", "7deg"]), {
    stiffness: 150,
    damping: 20,
  });

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  const reset = () => {
    mx.set(0);
    my.set(0);
  };

  const showCutout = !cutoutFailed;

  return (
    <motion.div
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className={cn("group relative [perspective:1200px]", className)}
    >
      {/* mt pushes the stage down so the subject has room to rise above it. */}
      <div className="relative mt-[14%]">
        <div className="relative aspect-[9/10]">
          {/* ---- Layer 1: warm bloom -------------------------------------- */}
          <div
            aria-hidden
            className="glow-ember pointer-events-none absolute inset-x-[-12%] top-[4%] bottom-[-6%] blur-2xl"
          />

          {/* ---- Layer 2: the ring ---------------------------------------- */}
          {/* Blurred copy first — it is the glow, not a shadow, so it sits
              under the crisp stroke rather than being cast by it. */}
          {/* Sized off the stage's *width*, and the stage is 9:10 — so 94% of
              width spans 0.9 x that of the height, i.e. 13% -> 98%. Both
              layers must stay in lockstep or the glow decouples from the
              stroke. */}
          <div
            aria-hidden
            className="border-ember-500/45 pointer-events-none absolute top-[13%] left-1/2 aspect-square w-[94%] -translate-x-1/2 rounded-full border-[10px] blur-[22px]"
          />
          <div
            aria-hidden
            className="border-ember-500/60 pointer-events-none absolute top-[13%] left-1/2 aspect-square w-[94%] -translate-x-1/2 rounded-full border-2 shadow-[0_0_50px_-10px_rgba(217,96,63,0.6),inset_0_0_45px_-14px_rgba(217,96,63,0.65)] transition-opacity duration-700 group-hover:opacity-90"
          />

          {/* ---- Layer 3: the subject ------------------------------------- */}
          {showCutout ? (
            /* Bottom-anchored and taller than the stage, so the overflow lands
               above. Height-based sizing with auto width preserves whatever
               aspect ratio the exported PNG happens to have.
               Plain <img>: next/image cannot lay out an unknown intrinsic
               aspect this way, and the file is already a hand-exported asset. */
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={profile.photoCutout}
              alt={`${profile.fullName}, ${profile.title}`}
              // onError alone is not enough: if the request 404s before React
              // hydrates, the error event fires with no handler attached and the
              // fallback never triggers — leaving a broken-image icon. The ref
              // re-checks load state on mount to catch that case.
              ref={(node) => {
                if (node && node.complete && node.naturalWidth === 0) {
                  setCutoutFailed(true);
                }
              }}
              onError={() => setCutoutFailed(true)}
              // left-1/2 + -translate-x-1/2 rather than inset-x-0 + mx-auto:
              // auto-margin centring is unreliable for an intrinsically-sized
              // image whose width isn't known until it decodes.
              className="pointer-events-none absolute bottom-0 left-1/2 z-10 h-[122%] w-auto max-w-none origin-bottom -translate-x-1/2 object-contain object-bottom drop-shadow-[0_24px_45px_rgba(0,0,0,0.85)] transition-transform duration-700 ease-out group-hover:scale-[1.02]"
            />
          ) : photoFailed ? (
            <MonogramFallback />
          ) : (
            /* No card behind this branch any more, so it carries its own
               rounding and vignette. */
            <div className="bg-carbon absolute inset-0 z-10 overflow-hidden rounded-[2rem]">
              <Image
                src={profile.photo}
                alt={`${profile.fullName}, ${profile.title}`}
                width={1053}
                height={1024}
                priority
                onError={() => setPhotoFailed(true)}
                sizes="(max-width: 768px) 70vw, (max-width: 1200px) 40vw, 460px"
                className="size-full object-cover object-[40%_50%] transition-transform duration-700 ease-out group-hover:scale-[1.02]"
              />
              <div className="from-void/85 pointer-events-none absolute inset-0 bg-gradient-to-t via-transparent to-transparent" />
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,transparent_38%,rgba(74,28,17,0.55)_100%)]" />
            </div>
          )}
        </div>

        {/* ---- Layer 4: floating badges ------------------------------- */}
        {/* Hidden below sm: the portrait column is only 230px there, and pills
            hanging off both edges would push the page into horizontal scroll. */}
        {showBadges &&
          heroBadges.map((badge, i) => (
            <FloatingBadge key={badge.id} badge={badge} index={i} />
          ))}
      </div>
    </motion.div>
  );
}

const CORNER_POSITION = {
  "top-left": "top-[16%] -left-4 md:-left-8",
  "top-right": "top-[6%] -right-3 md:-right-7",
  "bottom-left": "bottom-[22%] -left-5 md:-left-10",
  "bottom-right": "bottom-[8%] -right-3 md:-right-6",
} as const;

/* Keyed by the `icon` strings in heroBadges — data/resume.ts stays free of JSX,
   so the string-to-component mapping lands here. */
const BADGE_ICONS = {
  mail: Mail,
  github: GithubMark,
  linkedin: LinkedinMark,
} as const;

function FloatingBadge({
  badge,
  index,
}: {
  badge: (typeof heroBadges)[number];
  index: number;
}) {
  const Icon = BADGE_ICONS[badge.icon];
  // mailto: must not get target/rel; the http ones should open away from the
  // page. Same test Contact and About already use on their channel links.
  const external = badge.href.startsWith("http");

  return (
    <motion.div
      // translateZ pushes the pill toward the viewer, so the parent's tilt
      // parallaxes it against the subject instead of moving in lockstep.
      style={{ transform: "translateZ(60px)" }}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        delay: 0.7 + index * 0.12,
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={cn(
        "absolute z-20 hidden sm:block",
        CORNER_POSITION[badge.corner],
      )}
    >
      <motion.a
        href={badge.href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        // The pill is a bare mark, so it carries its own name for assistive
        // tech and a native tooltip for everyone else.
        aria-label={badge.label}
        title={badge.label}
        animate={{ y: [0, -7, 0] }}
        transition={{
          duration: 4.5 + index * 0.6,
          repeat: Infinity,
          ease: "easeInOut",
          delay: index * 0.4,
        }}
        // scale via motion rather than a hover:-translate-y utility: the float
        // above already owns `y`, and a CSS transform on the same element would
        // fight it. Motion composes y and scale as separate components.
        whileHover={{ scale: 1.12 }}
        whileTap={{ scale: 0.95 }}
        // Named group: the portrait root already owns an unnamed `group`, and
        // an anonymous one here would be shadowed by it.
        className="glass-ember focus-visible:outline-ember-400 group/badge block rounded-2xl p-2.5 shadow-[0_12px_30px_-8px_rgba(0,0,0,0.9)] focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        <Icon className="text-ember-300 group-hover/badge:text-ember-200 size-4 shrink-0 transition-colors" />
      </motion.a>
    </motion.div>
  );
}

function MonogramFallback() {
  return (
    <div className="bg-graphite absolute inset-0 z-10 grid place-items-center rounded-[2rem]">
      <div className="text-center">
        <span className="text-ember-400 font-display text-7xl font-bold tracking-tight">
          {profile.initials}
        </span>
        <p className="text-ember-600 mt-3 text-[11px] tracking-[0.2em] uppercase">
          Add public/profile.jpg
        </p>
      </div>
    </div>
  );
}
