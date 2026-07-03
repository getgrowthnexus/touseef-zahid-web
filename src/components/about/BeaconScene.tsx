"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

/* Deterministic PRNG (mulberry32) — same generator as the hero scene, so
   the dust field is identical on every mount. */
function mulberry32(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* The beacon — the bright octahedron from the top of the homepage's
   assembled structure, detached and brought close for inspection. An outer
   octahedral cage counter-rotates around it; the same dust orbits both. */
function Beacon({ animate }: { animate: boolean }) {
  const inner = useRef<THREE.LineSegments>(null);
  const outer = useRef<THREE.LineSegments>(null);

  const { innerGeo, outerGeo } = useMemo(
    () => ({
      innerGeo: new THREE.EdgesGeometry(new THREE.OctahedronGeometry(1.15)),
      outerGeo: new THREE.EdgesGeometry(new THREE.OctahedronGeometry(2.3)),
    }),
    [],
  );

  useEffect(
    () => () => {
      innerGeo.dispose();
      outerGeo.dispose();
    },
    [innerGeo, outerGeo],
  );

  useFrame((_, delta) => {
    if (!animate) return;
    const d = Math.min(delta, 0.05);
    if (inner.current) {
      inner.current.rotation.y += d * 0.22;
      inner.current.rotation.x += d * 0.07;
    }
    if (outer.current) {
      outer.current.rotation.y -= d * 0.06;
      outer.current.rotation.z += d * 0.03;
    }
  });

  return (
    <>
      <lineSegments ref={inner} geometry={innerGeo}>
        <lineBasicMaterial color="#fafafa" transparent opacity={0.55} />
      </lineSegments>
      <lineSegments ref={outer} geometry={outerGeo} rotation={[0.4, 0.7, 0.1]}>
        <lineBasicMaterial color="#fafafa" transparent opacity={0.12} />
      </lineSegments>
    </>
  );
}

/* Sparse grey dust shell — the material every scene on the site is made of. */
function Dust({ animate }: { animate: boolean }) {
  const points = useRef<THREE.Points>(null);

  const geometry = useMemo(() => {
    const rand = mulberry32(24866700);
    const count = 420;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 2.9 + rand() * 2.4;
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

/* Camera rig — pointer parallax over a slow idle drift. */
function Rig({
  pointer,
  animate,
  children,
}: {
  pointer: React.RefObject<{ x: number; y: number }>;
  animate: boolean;
  children: React.ReactNode;
}) {
  const group = useRef<THREE.Group>(null);
  const t = useRef(0);

  useFrame((_, delta) => {
    const g = group.current;
    if (!g) return;
    if (!animate) {
      g.rotation.set(0.12, 0.4, 0);
      return;
    }
    t.current += Math.min(delta, 0.05);
    const p = pointer.current;
    const targetY = p.x * 0.3 + t.current * 0.04;
    const targetX = p.y * 0.18 + 0.1;
    const k = Math.min(delta * 3, 1);
    g.rotation.y += (targetY - g.rotation.y) * k;
    g.rotation.x += (targetX - g.rotation.x) * k;
  });

  return <group ref={group}>{children}</group>;
}

export default function BeaconScene() {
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
        {/* Offset right of centre — the hero copy owns the left half. */}
        <group position={[1.2, 0.15, 0]}>
          <Rig pointer={pointer} animate={!reduced}>
            <Beacon animate={!reduced} />
            <Dust animate={!reduced} />
          </Rig>
        </group>
      </Canvas>
    </div>
  );
}
