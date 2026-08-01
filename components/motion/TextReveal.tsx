import { Fragment } from "react";

import { cn } from "@/lib/utils";

/** Marks an accented run inside `text`, e.g. "Work Exper[i]ence". */
const ACCENT = /(\[[^\]]+\])/;

/**
 * Renders a heading as plain text, with any [bracketed] run split into its own
 * span carrying `accentClassName` — the way a single letter's tittle gets the
 * ember fill while the rest of the word keeps the metal gradient.
 *
 * The brackets are a marker, not content: they're stripped, so the rendered
 * text nodes concatenate back to the original string and selecting the heading
 * copies clean text.
 *
 * No animation, and so no wrapper spans — the text nodes are the accessible
 * content directly, which is why this carries no aria-label.
 */
export function TextReveal({
  text,
  className,
  accentClassName,
  as: Tag = "span",
}: {
  text: string;
  className?: string;
  /** Applied to each [bracketed] run in `text`. */
  accentClassName?: string;
  as?: "span" | "h1" | "h2" | "h3" | "p";
}) {
  return (
    <Tag className={cn("block", className)}>
      {text
        .split(ACCENT)
        .filter(Boolean)
        .map((part, i) =>
          part.startsWith("[") ? (
            <span key={i} className={accentClassName}>
              {part.slice(1, -1)}
            </span>
          ) : (
            <Fragment key={i}>{part}</Fragment>
          ),
        )}
    </Tag>
  );
}
