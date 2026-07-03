"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import type { MotionValue } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

type RigProps = {
  pointer: React.RefObject<{ x: number; y: number }>;
  scrollProgress: MotionValue<number>;
  animate: boolean;
  children: React.ReactNode;
};

/* Parallax rig — lerps the whole scene toward pointer position and adds a
   scroll-progress rotation. Transform-only work inside a single group. */
function Rig({ pointer, scrollProgress, animate, children }: RigProps) {
  const group = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    const g = group.current;
    if (!g) return;
    const p = pointer.current;
    const targetX = p.y * 0.28 + scrollProgress.get() * Math.PI * 0.55;
    const targetY = p.x * 0.38;
    const k = animate ? Math.min(delta * 3, 1) : 1;
    g.rotation.x += (targetX - g.rotation.x) * k;
    g.rotation.y += (targetY - g.rotation.y) * k;
  });

  return <group ref={group}>{children}</group>;
}

/* Nested wireframe icosahedra — the engineered centrepiece. */
function Wireframes({ animate }: { animate: boolean }) {
  const spin = useRef<THREE.Group>(null);
  const inner = useRef<THREE.LineSegments>(null);

  const outerGeo = useMemo(
    () => new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(2.05, 1)),
    [],
  );
  const innerGeo = useMemo(
    () => new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.05, 0)),
    [],
  );

  useEffect(
    () => () => {
      outerGeo.dispose();
      innerGeo.dispose();
    },
    [outerGeo, innerGeo],
  );

  useFrame((_, delta) => {
    if (!animate) return;
    const d = Math.min(delta, 0.05);
    if (spin.current) spin.current.rotation.y += d * 0.1;
    if (inner.current) {
      inner.current.rotation.y -= d * 0.16;
      inner.current.rotation.x += d * 0.06;
    }
  });

  return (
    <group ref={spin}>
      <lineSegments geometry={outerGeo}>
        <lineBasicMaterial color="#fafafa" transparent opacity={0.28} />
      </lineSegments>
      <lineSegments ref={inner} geometry={innerGeo}>
        <lineBasicMaterial color="#fafafa" transparent opacity={0.12} />
      </lineSegments>
    </group>
  );
}

/* Deterministic PRNG (mulberry32) — render-pure, and the particle shell
   comes out identical on every mount. */
function mulberry32(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* Sparse grey particle shell around the icosahedra. */
function Particles({ animate }: { animate: boolean }) {
  const points = useRef<THREE.Points>(null);

  const geometry = useMemo(() => {
    const rand = mulberry32(20260703);
    const count = 600;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 2.8 + rand() * 2.4;
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geo;
  }, []);

  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame((_, delta) => {
    if (!animate || !points.current) return;
    points.current.rotation.y += Math.min(delta, 0.05) * 0.02;
  });

  return (
    <points ref={points} geometry={geometry}>
      <pointsMaterial
        color="#999999"
        size={0.02}
        sizeAttenuation
        transparent
        opacity={0.55}
        depthWrite={false}
      />
    </points>
  );
}

export default function HeroScene({
  scrollProgress,
}: {
  scrollProgress: MotionValue<number>;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const [inView, setInView] = useState(true);
  /* This component is ssr:false, so matchMedia is safe in the initialiser. */
  const [reduced] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  /* Pause the render loop entirely once the hero leaves the viewport. */
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) =>
      setInView(entry.isIntersecting),
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (reduced) return;
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduced]);

  return (
    <div ref={wrapRef} aria-hidden className="absolute inset-0">
      <Canvas
        dpr={[1, 2]}
        frameloop={reduced ? "demand" : inView ? "always" : "never"}
        camera={{ position: [0, 0, 6], fov: 42 }}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      >
        <Rig pointer={pointer} scrollProgress={scrollProgress} animate={!reduced}>
          <Wireframes animate={!reduced} />
          <Particles animate={!reduced} />
        </Rig>
      </Canvas>
    </div>
  );
}
