import type { SVGProps } from "react";

/**
 * The three slanted bars that stand in for the first E in SW(E)ET.
 *
 * Rebuilt as vector rather than loaded as a bitmap: the source artwork is black
 * lettering on white, which has nothing to sit on against this near-black
 * background. Drawn with fill="currentColor" so the ember tint comes from a
 * text-* class on the consumer, the same way GithubMark works.
 *
 * The viewBox is proportioned like a capital letter — taller than wide — so the
 * mark can be sized in em beside the surrounding text and stay on its baseline.
 */
export function SweetMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 100 132"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {/* Each bar steps left and sheds width as it descends, and tilts so its
          right edge rides higher — what gives the mark its forward lean. */}
      <polygon points="31,6 100,0 100,36 24,42" />
      <polygon points="20,54 86,47 86,83 13,90" />
      <polygon points="8,102 70,94 70,126 0,132" />
    </svg>
  );
}
