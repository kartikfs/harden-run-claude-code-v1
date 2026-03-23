"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

/* ── Tuning ────────────────────────────────────────────────────── */
const PARTICLE_COUNT  = 160;
const SPREAD          = 10;
const CONNECTION_DIST = 2.8;
const POINT_SIZE      = 0.025;
const TEAL            = new THREE.Color("#00C9A7");
const BLUE            = new THREE.Color("#3D7EFF");

/* ── Random point in a sphere ──────────────────────────────────── */
function randSphere(r: number): [number, number, number] {
  const theta = Math.random() * Math.PI * 2;
  const phi   = Math.acos(2 * Math.random() - 1);
  const rad   = Math.cbrt(Math.random()) * r;
  return [
    rad * Math.sin(phi) * Math.cos(theta),
    rad * Math.sin(phi) * Math.sin(theta),
    rad * Math.cos(phi),
  ];
}

/* ── Particles ─────────────────────────────────────────────────── */
function Nodes() {
  const { mouse } = useThree();
  const groupRef  = useRef<THREE.Group>(null);

  // Generate base positions once
  const positions = useMemo<[number,number,number][]>(
    () => Array.from({ length: PARTICLE_COUNT }, () => randSphere(SPREAD / 2)),
    []
  );

  // Build point geometry
  const pointGeo = useMemo(() => {
    const geo   = new THREE.BufferGeometry();
    const arr   = new Float32Array(PARTICLE_COUNT * 3);
    const col   = new Float32Array(PARTICLE_COUNT * 3);
    positions.forEach(([x, y, z], i) => {
      arr[i * 3]     = x;
      arr[i * 3 + 1] = y;
      arr[i * 3 + 2] = z;
      const t = Math.random();
      const c = TEAL.clone().lerp(BLUE, t);
      col[i * 3]     = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    });
    geo.setAttribute("position", new THREE.BufferAttribute(arr, 3));
    geo.setAttribute("color",    new THREE.BufferAttribute(col, 3));
    return geo;
  }, [positions]);

  // Build line geometry (connections between close points)
  const lineGeo = useMemo(() => {
    const verts: number[] = [];
    const cols:  number[] = [];
    for (let i = 0; i < positions.length; i++) {
      for (let j = i + 1; j < positions.length; j++) {
        const [ax,ay,az] = positions[i];
        const [bx,by,bz] = positions[j];
        const dist = Math.sqrt((ax-bx)**2 + (ay-by)**2 + (az-bz)**2);
        if (dist < CONNECTION_DIST) {
          const alpha = 1 - dist / CONNECTION_DIST;
          verts.push(ax,ay,az, bx,by,bz);
          // fade out further lines
          cols.push(0,0.79*alpha,0.66*alpha, 0,0.79*alpha,0.66*alpha);
        }
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(verts, 3));
    geo.setAttribute("color",    new THREE.Float32BufferAttribute(cols,  3));
    return geo;
  }, [positions]);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.elapsedTime;
    groupRef.current.rotation.y = t * 0.04  + mouse.x * 0.15;
    groupRef.current.rotation.x = t * 0.015 - mouse.y * 0.08;
  });

  return (
    <group ref={groupRef}>
      {/* Connection lines */}
      <lineSegments geometry={lineGeo}>
        <lineBasicMaterial vertexColors transparent opacity={0.18} />
      </lineSegments>

      {/* Nodes */}
      <points geometry={pointGeo}>
        <pointsMaterial
          size={POINT_SIZE}
          vertexColors
          transparent
          opacity={0.75}
          sizeAttenuation
        />
      </points>
    </group>
  );
}

/* ── Canvas export ─────────────────────────────────────────────── */
export default function ParticleNetwork() {
  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 55 }}
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 1.5]}
    >
      <Nodes />
    </Canvas>
  );
}
