"use client";

import { motion, useInView } from "motion/react";
import { Award, GraduationCap } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { ProfilePortrait } from "@/components/sections/ProfilePortrait";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { CHANNELS } from "@/components/sections/contact-channels";
import { aboutParagraphs, credentials, stats } from "@/data/resume";

/** Only the first two are shown; the card row is a pair by design. */
const HEADLINE_STATS = stats.slice(0, 2);

const CREDENTIAL_ICONS = {
  education: GraduationCap,
  award: Award,
} as const;

const CREDENTIAL_LABELS = {
  education: "Education",
  award: "Award",
} as const;

export function About() {
  return (
    <section id="about" className="relative py-28 sm:py-36">
      {/* Faint bloom anchoring the section without a hard background change. */}
      <div className="glow-radial pointer-events-none absolute top-0 left-1/2 h-[420px] w-[min(90vw,900px)] -translate-x-1/2 opacity-40 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[minmax(0,340px)_1fr] lg:gap-16">
          {/* ---- Left: heading, portrait, stats ------------------------- */}
          <div>
            {/* The size matches the shared default; only the leading is
                bespoke, and it is not a style choice — it pins the portrait
                below. Every clamp term is 0.8x this heading's original and the
                line-height 1/0.8, so the line box (font-size x line-height)
                works out to the same 1.02F it was at every viewport width.
                Without it a shorter box would drag the portrait, the stats and
                the credential cards upward.

                The font size is restated rather than inherited even though it
                duplicates the default: 1.275 is derived from this exact clamp,
                so writing both keeps the pair locked. Inheriting it would let a
                future change to the shared default silently break the
                arithmetic and drift the portrait — from another file. */}
            <SectionHeading
              title="About me"
              titleClassName="text-[clamp(1.4rem,3.2vw,2.2rem)] leading-[1.275]"
            />

            {/* mt absorbs the portrait subject's overflow — it rises ~0.105x
                its own width above its box, so ~31px at this size, and would
                otherwise run into the heading. */}
            <div className="mt-12 max-w-[210px]">
              <ProfilePortrait showBadges={false} />
            </div>

            {/* No card: adjacent text needs more separation than adjacent
                panels did, hence the wider gap. */}
            <RevealGroup
              className="mt-10 grid max-w-[300px] grid-cols-2 gap-8"
              stagger={0.09}
            >
              {HEADLINE_STATS.map((s) => (
                <RevealItem key={s.label}>
                  <Counter value={s.value} />
                  <p className="text-silver-500 mt-1.5 text-xs leading-snug tracking-wide">
                    {s.label}
                  </p>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>

          {/* ---- Right: bio rail, then contact grid --------------------- */}
          <div>
            <Reveal direction="up">
              <div className="relative pl-8">
                <span
                  aria-hidden
                  className="bg-ember-500 absolute top-1 bottom-1 left-0 w-px"
                />

                <div className="space-y-4">
                  {aboutParagraphs.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="text-silver-200 leading-relaxed"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* mt-12 rather than the tighter spacing a panelled bio would
                want: the paragraph above is bare text, so the two groups need
                more separation to read as separate. */}
            <RevealGroup
              className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2"
              stagger={0.08}
            >
              {credentials.map((credential) => {
                const Icon = CREDENTIAL_ICONS[credential.kind];

                return (
                  <RevealItem key={credential.id} className="h-full">
                    <div className="glass border-glow h-full rounded-none p-4">
                      <div className="flex items-center gap-3">
                        {/* Bare icon, no tile — matching the contact cards. */}
                        <Icon className="text-ember-400 size-4 shrink-0" />
                        <p className="text-silver-500 text-[10px] font-semibold tracking-wide uppercase">
                          {CREDENTIAL_LABELS[credential.kind]}
                        </p>
                      </div>

                      <h3 className="text-silver-100 mt-3 text-sm font-semibold">
                        {credential.title}
                      </h3>
                      <p className="text-silver-400 mt-1 text-xs leading-relaxed">
                        {credential.org}
                      </p>
                      <p className="text-silver-500 mt-1.5 font-mono text-xs">
                        {[credential.meta, credential.period]
                          .filter(Boolean)
                          .join(" · ")}
                      </p>
                    </div>
                  </RevealItem>
                );
              })}
            </RevealGroup>

          </div>
        </div>

        {/* ---- Full-width contact strip ------------------------------- */}
        {/* A sibling of the two-column grid, not a child of it, so it spans
            the whole section. Bare text, no cards: three layouts, because
            five full-length values only share one line once the container is
            wide — stacked, then paired, then the single row. */}
        <RevealGroup
          className="mt-8 grid grid-cols-1 gap-y-4 border-t border-white/8 pt-5 sm:grid-cols-2 lg:flex lg:items-center lg:justify-between lg:gap-y-0"
          stagger={0.06}
        >
          {CHANNELS.map((channel) => {
            const Icon = channel.icon;
            const inner = (
              <>
                <Icon className="text-ember-400 size-4 shrink-0" />
                <span className="text-silver-100 truncate text-sm transition-colors group-hover/ch:text-white">
                  {channel.value}
                </span>
              </>
            );

            return (
              <RevealItem
                key={channel.label}
                // The rule lives on the item, so it only appears once the row
                // is horizontal and never before the first entry.
                className="min-w-0 lg:border-l lg:border-white/10 lg:px-5 lg:first:border-l-0 lg:first:pl-0 lg:last:pr-0"
              >
                {channel.href ? (
                  <a
                    href={channel.href}
                    target={
                      channel.href.startsWith("http") ? "_blank" : undefined
                    }
                    rel={
                      channel.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    aria-label={`${channel.label}: ${channel.value}`}
                    className="group/ch flex min-w-0 items-center gap-3"
                  >
                    {inner}
                  </a>
                ) : (
                  <div className="flex min-w-0 items-center gap-3">{inner}</div>
                )}
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}

/**
 * Counts up when scrolled into view.
 *
 * Values like "8+" carry a suffix, so the numeric part is parsed out and the
 * rest is appended verbatim — that keeps the data file human-readable instead
 * of forcing {number, suffix} pairs. The suffix picks up the ember accent.
 */
function Counter({ value }: { value: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const target = parseInt(value, 10);
  const suffix = value.replace(/[0-9]/g, "");
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView || Number.isNaN(target)) return;

    let frame = 0;
    const duration = 1100;
    const start = performance.now();

    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      // Ease-out cubic: fast start, gentle settle on the final number.
      setN(Math.round(target * (1 - Math.pow(1 - t, 3))));
      if (t < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, target]);

  return (
    <motion.p
      ref={ref}
      className="text-metal font-display text-4xl font-bold tracking-tight"
    >
      {Number.isNaN(target) ? value : n}
      {/* text-metal on the parent sets -webkit-text-fill-color: transparent,
          which inherits and overrides `color` outright in Chrome and Safari —
          so text-ember-500 alone can never win here. currentColor resolves to
          the ember set on this same element, keeping the two in step. */}
      {suffix && (
        <span className="text-ember-500 [-webkit-text-fill-color:currentColor]">
          {suffix}
        </span>
      )}
    </motion.p>
  );
}
