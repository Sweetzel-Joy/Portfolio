"use client";

import { AdaptiveDpr, PerformanceMonitor } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect, useRef, useState } from "react";

import { ParticleField } from "@/components/three/ParticleField";
import { SceneFallback } from "@/components/three/SceneFallback";
import { useClientCaps } from "@/lib/use-client-caps";

/**
 * The <Canvas> wrapper and every performance guard.
 *
 * Rendered through next/dynamic with ssr:false (see Hero.tsx) so `three` never
 * enters the server bundle and there's no window-undefined hazard.
 */
export function HeroScene() {
  const { ready, can3D } = useClientCaps();
  const host = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const [dpr, setDpr] = useState(1.5);

  /* Stop rendering entirely once the hero scrolls away. Without this the GPU
     keeps drawing an invisible scene for the whole rest of the page — the
     single biggest battery win available here. */
  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Until caps are known, and whenever 3D is off, show the CSS stand-in.
  if (!ready || !can3D) {
    return (
      <div ref={host} className="absolute inset-0">
        <SceneFallback />
      </div>
    );
  }

  return (
    <div ref={host} className="absolute inset-0">
      {/* Slight knock-back so the chrome reads as atmosphere behind the
          portrait rather than as the page's subject. */}
      <div className="absolute inset-0 opacity-85">
        <Canvas
          // 'never' parks the render loop without tearing down the GL context,
          // so scrolling back up resumes instantly.
          frameloop={inView ? "always" : "never"}
          dpr={dpr}
          camera={{ position: [0, 0, 8.5], fov: 42 }}
          gl={{
            antialias: false,
            alpha: true,
            powerPreference: "high-performance",
          }}
          style={{ pointerEvents: "none" }}
        >
          {/* Steps DPR down on weak GPUs and back up when there's headroom. */}
          <PerformanceMonitor
            onDecline={() => setDpr(1)}
            onIncline={() => setDpr(Math.min(2, window.devicePixelRatio))}
          />
          <AdaptiveDpr pixelated />

          {/* Particles only. The metal knot and its lighting rig are gone;
              pointsMaterial is unlit, so no <Environment> is needed — keeping
              one would render an offscreen cubemap every mount for nothing. */}
          <Suspense fallback={null}>
            <ParticleField />
          </Suspense>
        </Canvas>
      </div>

      {/* Fades the scene into the page edges so it never ends on a hard line. */}
      <div className="from-void pointer-events-none absolute inset-0 bg-gradient-to-t via-transparent to-transparent" />
    </div>
  );
}

export default HeroScene;
