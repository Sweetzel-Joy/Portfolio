"use client";

import { useEffect, useState } from "react";

export type ClientCaps = {
  /** False during SSR and the first paint — never branch on caps before this. */
  ready: boolean;
  reducedMotion: boolean;
  isMobile: boolean;
  hasWebGL: boolean;
  /** The single gate the 3D scene checks. */
  can3D: boolean;
};

const INITIAL: ClientCaps = {
  ready: false,
  reducedMotion: false,
  isMobile: false,
  hasWebGL: false,
  can3D: false,
};

function detectWebGL(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl")),
    );
  } catch {
    return false;
  }
}

/**
 * Detects whether this client should get the real 3D scene.
 *
 * Returns ready:false on the server and on the first client render so markup
 * matches and hydration stays clean; consumers render the static fallback until
 * ready flips true.
 */
export function useClientCaps(): ClientCaps {
  const [caps, setCaps] = useState<ClientCaps>(INITIAL);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobileQuery = window.matchMedia("(max-width: 767px)");
    const hasWebGL = detectWebGL();

    const sync = () => {
      const reducedMotion = motionQuery.matches;
      const isMobile = mobileQuery.matches;
      setCaps({
        ready: true,
        reducedMotion,
        isMobile,
        hasWebGL,
        can3D: hasWebGL && !reducedMotion && !isMobile,
      });
    };

    sync();
    motionQuery.addEventListener("change", sync);
    mobileQuery.addEventListener("change", sync);
    return () => {
      motionQuery.removeEventListener("change", sync);
      mobileQuery.removeEventListener("change", sync);
    };
  }, []);

  return caps;
}

/** Standalone media-query hook for layout branching. */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia(query);
    const sync = () => setMatches(mql.matches);
    sync();
    mql.addEventListener("change", sync);
    return () => mql.removeEventListener("change", sync);
  }, [query]);

  return matches;
}
