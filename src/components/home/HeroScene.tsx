"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import type { MotionValue } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

/* Deterministic PRNG (mulberry32) — render-pure, so the scatter field and
   particle shell come out identical on every mount. */
function mulberry32(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* The authored structure — a small construction of modules, beams, and a
   beacon that reads as a system being built. Each piece has a resting place;
   scroll carries it there from a scattered start. */
type PieceDef = {
  kind: "box" | "oct" | "tet";
  size: [number, number, number];
  target: [number, number, number];
  opacity: number;
};

const PIECES: PieceDef[] = [
  { kind: "box", size: [1.7, 1.7, 1.7], target: [0, -0.95, 0], opacity: 0.32 },
  { kind: "box", size: [1.25, 1.25, 1.25], target: [0.28, 0.55, 0.05], opacity: 0.3 },
  { kind: "box", size: [0.9, 0.9, 0.9], target: [-0.18, 1.62, 0.12], opacity: 0.3 },
  { kind: "box", size: [3.9, 0.09, 0.09], target: [0, -1.85, 0], opacity: 0.24 },
  { kind: "box", size: [0.09, 0.09, 3.9], target: [0, -1.85, 0], opacity: 0.24 },
  { kind: "box", size: [0.72, 0.72, 0.72], target: [1.45, -0.4, 0.6], opacity: 0.22 },
  { kind: "box", size: [0.55, 0.55, 0.55], target: [-1.35, 0.2, -0.55], opacity: 0.22 },
  { kind: "box", size: [0.09, 2.8, 0.09], target: [1.12, 0.05, -0.9], opacity: 0.2 },
  { kind: "box", size: [0.09, 2.2, 0.09], target: [-1.05, -0.7, 0.85], opacity: 0.2 },
  { kind: "oct", size: [0.45, 0, 0], target: [-0.18, 2.55, 0.12], opacity: 0.5 },
  { kind: "tet", size: [0.5, 0, 0], target: [-1.6, -1.45, 0.95], opacity: 0.24 },
];

function makeGeometry(piece: PieceDef) {
  if (piece.kind === "oct")
    return new THREE.EdgesGeometry(new THREE.OctahedronGeometry(piece.size[0]));
  if (piece.kind === "tet")
    return new THREE.EdgesGeometry(new THREE.TetrahedronGeometry(piece.size[0]));
  return new THREE.EdgesGeometry(new THREE.BoxGeometry(...piece.size));
}

type ScatterState = {
  start: THREE.Vector3;
  startRot: THREE.Euler;
};

const easeOutCubic = (p: number) => 1 - Math.pow(1 - p, 3);
const clamp01 = (v: number) => Math.min(Math.max(v, 0), 1);

/* Per-piece stagger window: piece i starts assembling slightly after i-1,
   so the structure reads as built in sequence, base first. */
function pieceProgress(assembleP: number, i: number) {
  const offset = i * 0.045;
  return easeOutCubic(clamp01((assembleP - offset) / 0.62));
}

function Structure({
  scrollProgress,
  animate,
}: {
  scrollProgress: MotionValue<number>;
  animate: boolean;
}) {
  const refs = useRef<(THREE.LineSegments | null)[]>([]);
  const invalidate = useThree((state) => state.invalidate);

  const { geometries, scatter } = useMemo(() => {
    const rand = mulberry32(20260703);
    const geometries = PIECES.map(makeGeometry);
    const scatter: ScatterState[] = PIECES.map((piece) => {
      /* Random unit direction × distance — every piece flies in from its
         own corner of space. */
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      const dist = 3.4 + rand() * 3.4;
      return {
        start: new THREE.Vector3(
          piece.target[0] + dist * Math.sin(phi) * Math.cos(theta),
          piece.target[1] + dist * Math.sin(phi) * Math.sin(theta),
          piece.target[2] + dist * Math.cos(phi),
        ),
        startRot: new THREE.Euler(
          (rand() - 0.5) * Math.PI * 2.2,
          (rand() - 0.5) * Math.PI * 2.2,
          (rand() - 0.5) * Math.PI * 1.4,
        ),
      };
    });
    return { geometries, scatter };
  }, []);

  useEffect(
    () => () => geometries.forEach((g) => g.dispose()),
    [geometries],
  );

  const apply = (assembleP: number) => {
    for (let i = 0; i < PIECES.length; i++) {
      const seg = refs.current[i];
      if (!seg) continue;
      const k = pieceProgress(assembleP, i);
      const { start, startRot } = scatter[i];
      const [tx, ty, tz] = PIECES[i].target;
      seg.position.set(
        start.x + (tx - start.x) * k,
        start.y + (ty - start.y) * k,
        start.z + (tz - start.z) * k,
      );
      seg.rotation.set(
        startRot.x * (1 - k),
        startRot.y * (1 - k),
        startRot.z * (1 - k),
      );
      const mat = seg.material as THREE.LineBasicMaterial;
      mat.opacity = PIECES[i].opacity * (0.3 + 0.7 * k);
    }
  };

  /* Reduced motion still shows the finished structure — apply the final
     state once and request a demand-mode frame for it. */
  useEffect(() => {
    if (animate) return;
    apply(1);
    invalidate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [animate, invalidate]);

  useFrame(() => {
    if (!animate) return;
    /* Assembly completes across the first ~55% of the pinned scroll. */
    apply(clamp01(scrollProgress.get() / 0.55));
  });

  return (
    <>
      {PIECES.map((piece, i) => (
        <lineSegments
          key={i}
          geometry={geometries[i]}
          ref={(el) => {
            refs.current[i] = el;
          }}
        >
          <lineBasicMaterial color="#fafafa" transparent opacity={0} />
        </lineSegments>
      ))}
    </>
  );
}

/* Sparse grey particle shell around the structure — the same dust the
   worldwide globe is made of later, so the page reads as one material. */
function Particles({ animate }: { animate: boolean }) {
  const points = useRef<THREE.Points>(null);

  const geometry = useMemo(() => {
    const rand = mulberry32(19990111);
    const count = 550;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 3.2 + rand() * 2.6;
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
        opacity={0.5}
        depthWrite={false}
      />
    </points>
  );
}

/* Camera rig — pointer parallax, a slow idle turn, and an extra orbit that
   only kicks in once the structure is assembled (the second half of the
   pinned scroll becomes an inspection pass around the finished build). */
function Rig({
  pointer,
  scrollProgress,
  animate,
  children,
}: {
  pointer: React.RefObject<{ x: number; y: number }>;
  scrollProgress: MotionValue<number>;
  animate: boolean;
  children: React.ReactNode;
}) {
  const group = useRef<THREE.Group>(null);
  const t = useRef(0);

  useFrame((_, delta) => {
    const g = group.current;
    if (!g) return;
    if (!animate) {
      g.rotation.set(0.1, 0.5, 0);
      return;
    }
    t.current += Math.min(delta, 0.05);
    const p = pointer.current;
    const inspect = Math.max(0, scrollProgress.get() - 0.55) / 0.45;
    const targetY =
      p.x * 0.35 + t.current * 0.06 + inspect * Math.PI * 0.6;
    const targetX = p.y * 0.22 + 0.08 + inspect * 0.35;
    const k = Math.min(delta * 3, 1);
    g.rotation.y += (targetY - g.rotation.y) * k;
    g.rotation.x += (targetX - g.rotation.x) * k;
  });

  return <group ref={group}>{children}</group>;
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
        camera={{ position: [0, 0, 6.5], fov: 42 }}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      >
        <Rig pointer={pointer} scrollProgress={scrollProgress} animate={!reduced}>
          <Structure scrollProgress={scrollProgress} animate={!reduced} />
          <Particles animate={!reduced} />
        </Rig>
      </Canvas>
    </div>
  );
}
