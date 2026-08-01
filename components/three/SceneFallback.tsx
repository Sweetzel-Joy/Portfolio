/**
 * The no-3D stand-in: mobile, reduced-motion, machines without WebGL, and the
 * brief window while the Canvas chunk loads.
 *
 * Deliberately holds no radial or conic gradient. This used to draw a ring
 * imitating the metal knot; both are gone, and a purely vertical wash is the
 * one shape that cannot reintroduce a circle through this path.
 */
export function SceneFallback() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Faint top-down lift, so the hero has depth without a visible form. */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/[0.025] via-transparent to-transparent" />

      {/* Bottom fade into the page background. */}
      <div className="from-void absolute inset-0 bg-gradient-to-t via-transparent to-transparent" />
    </div>
  );
}
