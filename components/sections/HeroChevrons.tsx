/**
 * An outlined `</>` sitting behind the hero copy, set as one glyph.
 *
 * Static: no cursor tracking, no drift, no hover brightening. Held at the
 * opacity the animated version rested at, so the hero looks unchanged whenever
 * the pointer is away from it.
 *
 * Sits at z-[1]: the hero's backmost layer, below the copy grid, scroll cue and
 * TechStrip (z-10/z-20). `pointer-events-none` is load-bearing — the layer spans
 * the whole hero, so without it every CTA and nav click in that area would land
 * here instead.
 */

/* All three glyphs share one 238x120 box, so they are guaranteed the same
   scale as a single symbol. Each is a hollow band — outer edge to the tip, back
   along the inner edge — laid out left to right with 16 units between them:
   `<` spans 8-80, `/` 96-142, `>` 158-230.

   The `<` is mirrored in its own coordinates rather than with scaleX, because
   flipping the whole box would reverse the glyph order to `>/<`. */
const TAG_OPEN_PATH = "M80 6 L8 60 L80 114 L80 88 L42 60 L80 32 Z";
const TAG_SLASH_PATH = "M96 114 L128 6 L142 6 L110 114 Z";
const TAG_CLOSE_PATH = "M158 6 L230 60 L158 114 L158 88 L196 60 L158 32 Z";

export function HeroChevrons() {
  return (
    <div
      aria-hidden
      // Hidden below md: the hero stacks on phones and a large shape behind
      // body copy costs legibility for pure decoration.
      className="text-ember-500 pointer-events-none absolute inset-0 z-[1] hidden opacity-[0.16] md:block"
    >
      <svg
        viewBox="0 0 238 120"
        fill="none"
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
      </svg>
    </div>
  );
}
