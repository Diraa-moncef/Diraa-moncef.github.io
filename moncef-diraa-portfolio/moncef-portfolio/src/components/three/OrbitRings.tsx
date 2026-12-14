"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/** Anneaux orbitaux + balayage radar + éclats flottants autour du globe. */
export default function OrbitRings({ reduced = false }: { reduced?: boolean }) {
  const r1 = useRef<THREE.Mesh>(null);
  const r2 = useRef<THREE.Mesh>(null);
  const sweep = useRef<THREE.Mesh>(null);
  const shards = useRef<THREE.Group>(null);

  const sweepGeo = useMemo(() => new THREE.RingGeometry(1.9, 2.55, 64, 1, 0, Math.PI / 5), []);
  const ticksGeo = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i < 120; i++) {
      const a = (i / 120) * Math.PI * 2;
      const r0 = 2.62, r1 = i % 10 === 0 ? 2.74 : 2.67;
      pts.push(new THREE.Vector3(Math.cos(a) * r0, Math.sin(a) * r0, 0), new THREE.Vector3(Math.cos(a) * r1, Math.sin(a) * r1, 0));
    }
    return new THREE.BufferGeometry().setFromPoints(pts);
  }, []);

  useFrame((_, d) => {
    if (reduced) return;
    if (r1.current) r1.current.rotation.z += d * 0.15;
    if (r2.current) r2.current.rotation.z -= d * 0.09;
    if (sweep.current) sweep.current.rotation.z -= d * 0.8;
    if (shards.current) shards.current.rotation.y += d * 0.12;
  });

  return (
    <group>
      <group rotation={[Math.PI / 2.15, 0, 0]}>
        <mesh ref={sweep} geometry={sweepGeo}>
          <meshBasicMaterial color="#ff2a3d" transparent opacity={0.09} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} depthWrite={false} />
        </mesh>
        <lineSegments geometry={ticksGeo}>
          <lineBasicMaterial color="#ff4d5e" transparent opacity={0.35} />
        </lineSegments>
        <mesh>
          <ringGeometry args={[2.55, 2.56, 128]} />
          <meshBasicMaterial color="#ff2a3d" transparent opacity={0.4} side={THREE.DoubleSide} />
        </mesh>
      </group>
      <mesh ref={r1} rotation={[1.1, 0.4, 0]}>
        <torusGeometry args={[2.25, 0.004, 8, 200]} />
        <meshBasicMaterial color="#d6d3ce" transparent opacity={0.25} />
      </mesh>
      <mesh ref={r2} rotation={[-0.6, 0.9, 0]}>
        <torusGeometry args={[2.05, 0.003, 8, 200, Math.PI * 1.3]} />
        <meshBasicMaterial color="#ff2a3d" transparent opacity={0.55} />
      </mesh>
      <group ref={shards}>
        {[
          [2.9, 0.9, -0.4], [2.6, -1.5, 0.6], [1.2, -1.9, 1.4], [-1.4, 1.7, -1.6], [0.3, 2.3, 1.2],
        ].map((p, i) => (
          <mesh key={i} position={p as [number, number, number]} rotation={[i, i * 0.7, 0]}>
            <octahedronGeometry args={[0.06 + (i % 3) * 0.03, 0]} />
            <meshBasicMaterial color={i % 2 ? "#ff2a3d" : "#9a98a3"} wireframe />
          </mesh>
        ))}
      </group>
    </group>
  );
}
