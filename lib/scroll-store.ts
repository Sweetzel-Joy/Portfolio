/**
 * A plain module-level object bridging Lenis -> the R3F render loop.
 *
 * Deliberately NOT React state. Scroll fires ~120x/sec; routing it through
 * useState (or through props into <Canvas>) would re-render the whole 3D
 * subtree on every frame. useFrame reads this object directly instead, so the
 * scene animates at 60fps with zero React renders.
 */
export const scrollState = {
  /** 0 -> 1 across the whole document. */
  progress: 0,
  /** Pixels scrolled from the top. */
  offset: 0,
  /** Signed scroll velocity from Lenis; drives the "stretch on flick" effect. */
  velocity: 0,
};

export function setScrollState(next: Partial<typeof scrollState>) {
  Object.assign(scrollState, next);
}
