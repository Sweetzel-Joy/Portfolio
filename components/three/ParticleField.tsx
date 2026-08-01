"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

import { scrollState } from "@/lib/scroll-store";

const COUNT = 1200;
const SEED = 0x9e3779b9;

/**
 * mulberry32 — a tiny seeded PRNG.
 *
 * Math.random() is impure and React's rules-of-hooks lint rejects it during
 * render; more practically, an unseeded layout would differ between renders.
 * Seeding makes the cloud deterministic and the memo genuinely pure.
 */
function makeRandom(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Silver dust drifting through the hero.
 *
 * One <points> with a single buffer — 1200 individual meshes would be 1200 draw
 * calls; this is one. Positions are generated once and memoised; per-frame work
 * is limited to rotating the cloud and reading the scroll store.
 */
export function ParticleField() {
  const points = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const random = makeRandom(SEED);
    const positions = new Float32Array(COUNT * 3);

    for (let i = 0; i < COUNT; i++) {
      // Distributed on a shell rather than through a cube, so the cloud reads
      // as a sphere of dust around the knot with a hollow centre.
      const radius = 5 + random() * 9;
      const theta = random() * Math.PI * 2;
      const phi = Math.acos(2 * random() - 1);

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      // Flattened on Y so the cloud is a lens, not a ball — reads better in a
      // wide viewport.
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.6;
      positions[i * 3 + 2] = radius * Math.cos(phi);
    }

    return positions;
  }, []);

  useFrame((_, delta) => {
    if (!points.current) return;
    const dt = Math.min(delta, 0.1);
    const { progress } = scrollState;

    points.current.rotation.y += dt * 0.02;
    // The cloud drifts toward the camera on scroll, which reads as moving
    // through it rather than past it.
    points.current.position.z = progress * 8;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={COUNT}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        color="#c8ccd2"
        transparent
        opacity={0.5}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
