"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

/* The worldwide scene reuses the hero's material language: the globe is
   built from the same grey dust the structure floated in. */

const RADIUS = 2;

/* lat/lon (degrees) → position on the sphere surface. */
function latLonToVec3(lat: number, lon: number, r: number) {
  const latR = (lat * Math.PI) / 180;
  const lonR = (lon * Math.PI) / 180;
  return new THREE.Vector3(
    r * Math.cos(latR) * Math.cos(lonR),
    r * Math.sin(latR),
    -r * Math.cos(latR) * Math.sin(lonR),
  );
}

/* Where the work actually lives — same four points as the LOCATIONS list. */
const MARKERS: [number, number][] = [
  [24.86, 67.0], // Karachi
  [17.97, -76.79], // Kingston
  [6.52, 3.38], // Lagos
  [60.17, 24.94], // Helsinki
];

function Globe({ animate }: { animate: boolean }) {
  const group = useRef<THREE.Group>(null);

  const { shellGeometry, markerGeometry } = useMemo(() => {
    /* Fibonacci sphere — evenly distributed dust, no clumped poles. */
    const count = 1200;
    const positions = new Float32Array(count * 3);
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = golden * i;
      positions[i * 3] = Math.cos(theta) * r * RADIUS;
      positions[i * 3 + 1] = y * RADIUS;
      positions[i * 3 + 2] = Math.sin(theta) * r * RADIUS;
    }
    const shellGeometry = new THREE.BufferGeometry();
    shellGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3),
    );

    const markerPositions = new Float32Array(MARKERS.length * 3);
    MARKERS.forEach(([lat, lon], i) => {
      const v = latLonToVec3(lat, lon, RADIUS * 1.01);
      markerPositions[i * 3] = v.x;
      markerPositions[i * 3 + 1] = v.y;
      markerPositions[i * 3 + 2] = v.z;
    });
    const markerGeometry = new THREE.BufferGeometry();
    markerGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(markerPositions, 3),
    );

    return { shellGeometry, markerGeometry };
  }, []);

  useEffect(
    () => () => {
      shellGeometry.dispose();
      markerGeometry.dispose();
    },
    [shellGeometry, markerGeometry],
  );

  useFrame((_, delta) => {
    if (!animate || !group.current) return;
    group.current.rotation.y += Math.min(delta, 0.05) * 0.08;
  });

  return (
    <group ref={group} rotation={[0.25, 0.6, 0]}>
      <points geometry={shellGeometry}>
        <pointsMaterial
          color="#999999"
          size={0.015}
          sizeAttenuation
          transparent
          opacity={0.35}
          depthWrite={false}
        />
      </points>
      <points geometry={markerGeometry}>
        <pointsMaterial
          color="#fafafa"
          size={0.07}
          sizeAttenuation
          transparent
          opacity={0.95}
          depthWrite={false}
        />
      </points>
    </group>
  );
}

export default function GlobeScene() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  /* ssr:false component — matchMedia is safe in the initialiser. */
  const [reduced] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) =>
      setInView(entry.isIntersecting),
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrapRef} aria-hidden className="absolute inset-0">
      <Canvas
        dpr={[1, 2]}
        frameloop={reduced ? "demand" : inView ? "always" : "never"}
        camera={{ position: [0, 0, 5.4], fov: 42 }}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      >
        <Globe animate={!reduced} />
      </Canvas>
    </div>
  );
}
