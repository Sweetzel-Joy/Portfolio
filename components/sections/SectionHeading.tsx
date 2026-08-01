"use client";

import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { cn } from "@/lib/utils";

/**
 * Shared section header: optional numbered eyebrow, metal title, optional lede.
 *
 * The eyebrow is opt-in — About drops it while every other section keeps it.
 */
export function SectionHeading({
  index,
  eyebrow,
  title,
  lede,
  align = "left",
  className,
  titleClassName,
  titleAccentClassName,
}: {
  index?: string;
  eyebrow?: string;
  title: string;
  lede?: string;
  align?: "left" | "center";
  className?: string;
  /** Per-section override for the h2 — appended last so twMerge wins. */
  titleClassName?: string;
  /** Applied to any [bracketed] run in `title`. See TextReveal. */
  titleAccentClassName?: string;
}) {
  const hasEyebrow = Boolean(index || eyebrow);

  return (
    <div
      className={cn(
        align === "center" && "mx-auto max-w-2xl text-center",
        className,
      )}
    >
      {hasEyebrow && (
        <Reveal direction="up" duration={0.7}>
          <div
            className={cn(
              "flex items-center gap-3",
              align === "center" && "justify-center",
            )}
          >
            <span className="text-silver-500 font-mono text-xs">{index}</span>
            <span className="rule-x w-8" />
            <span className="text-silver-400 text-[11px] tracking-[0.28em] uppercase">
              {eyebrow}
            </span>
          </div>
        </Reveal>
      )}

      <TextReveal
        as="h2"
        text={title}
        className={cn(
          "text-metal font-display text-[clamp(1.4rem,3.2vw,2.2rem)] leading-[1.02] font-bold tracking-[-0.025em]",
          // Only spaces off the eyebrow. Without one the title leads the
          // section and should sit on the section's own py rhythm.
          hasEyebrow && "mt-5",
          // Last: cn is twMerge(clsx(...)), which resolves conflicting
          // utilities in favour of the later one, so an incoming font-size
          // replaces the default rather than fighting it in the cascade.
          titleClassName,
        )}
        accentClassName={titleAccentClassName}
      />

      {lede && (
        <Reveal direction="up" delay={0.15}>
          <p
            className={cn(
              "text-silver-400 mt-5 max-w-xl text-base leading-relaxed",
              align === "center" && "mx-auto",
            )}
          >
            {lede}
          </p>
        </Reveal>
      )}
    </div>
  );
}
