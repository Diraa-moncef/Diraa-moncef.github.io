"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const RADIUS = 1.6;
const NODE_COUNT = 520;
const ARC_COUNT = 14;

/** Points répartis uniformément sur une sphère (spirale de Fibonacci). */
function fibonacciSphere(n: number, r: number) {
  const pts: THREE.Vector3[] = [];
  const phi = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const radius = Math.sqrt(1 - y * y);
    const theta = phi * i;
    pts.push(new THREE.Vector3(Math.cos(theta) * radius * r, y * r, Math.sin(theta) * radius * r));
  }
  return pts;
}

// PRNG déterministe : même scène à chaque chargement
function mulberry32(a: number) {
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export default function NetworkGlobe({ reduced = false }: { reduced?: boolean }) {
  const group = useRef<THREE.Group>(null);
  const pulses = useRef<THREE.InstancedMesh>(null);
  const targets = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const { nodeGeo, arcs, arcGeos, targetPts } = useMemo(() => {
    const rand = mulberry32(1337);
    const pts = fibonacciSphere(NODE_COUNT, RADIUS);
    const nodeGeo = new THREE.BufferGeometry().setFromPoints(pts);

    const arcs: THREE.QuadraticBezierCurve3[] = [];
    const targetPts: THREE.Vector3[] = [];
    for (let i = 0; i < ARC_COUNT; i++) {
      const a = pts[Math.floor(rand() * pts.length)];
      const b = pts[Math.floor(rand() * pts.length)];
      if (a.distanceTo(b) < 1.2) { i--; continue; }
      const mid = a.clone().add(b).multiplyScalar(0.5);
      const lift = RADIUS + 0.35 + a.distanceTo(b) * 0.35;
      mid.normalize().multiplyScalar(lift);
      arcs.push(new THREE.QuadraticBezierCurve3(a, mid, b));
      targetPts.push(b);
    }
    const arcGeos = arcs.map((c, i) => {
      const g = new THREE.BufferGeometry().setFromPoints(c.getPoints(48));
      const m = new THREE.LineBasicMaterial({
        color: i % 3 === 0 ? "#ff7a45" : "#ff2a3d",
        transparent: true,
        opacity: 0.45,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      return new THREE.Line(g, m);
    });
    return { nodeGeo, arcs, arcGeos, targetPts };
  }, []);

  const offsets = useMemo(() => arcs.map((_, i) => (i * 0.137) % 1), [arcs]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (group.current && !reduced) group.current.rotation.y += delta * 0.06;

    if (pulses.current) {
      arcs.forEach((curve, i) => {
        const speed = 0.18 + (i % 4) * 0.04;
        const p = (offsets[i] + t * speed) % 1;
        dummy.position.copy(curve.getPoint(p));
        const s = 0.018 + Math.sin(p * Math.PI) * 0.02;
        dummy.scale.setScalar(s);
        dummy.updateMatrix();
        pulses.current!.setMatrixAt(i, dummy.matrix);
      });
      pulses.current.instanceMatrix.needsUpdate = true;
    }
    if (targets.current) {
      targetPts.forEach((pt, i) => {
        dummy.position.copy(pt);
        dummy.scale.setScalar(0.022 + (Math.sin(t * 3 + i) * 0.5 + 0.5) * 0.02);
        dummy.updateMatrix();
        targets.current!.setMatrixAt(i, dummy.matrix);
      });
      targets.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group ref={group} rotation={[0.35, 0, 0.12]}>
      {/* core */}
      <mesh>
        <sphereGeometry args={[RADIUS * 0.985, 64, 64]} />
        <meshBasicMaterial color="#09090d" transparent opacity={0.92} />
      </mesh>
      {/* wire shell */}
      <mesh>
        <icosahedronGeometry args={[RADIUS * 1.002, 5]} />
        <meshBasicMaterial color="#ff2a3d" wireframe transparent opacity={0.05} />
      </mesh>
      {/* atmosphere */}
      <mesh scale={1.18}>
        <sphereGeometry args={[RADIUS, 48, 48]} />
        <meshBasicMaterial color="#ff2a3d" transparent opacity={0.035} side={THREE.BackSide} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
      {/* nodes */}
      <points geometry={nodeGeo}>
        <pointsMaterial color="#d6d3ce" size={0.018} sizeAttenuation transparent opacity={0.7} depthWrite={false} />
      </points>
      {/* attack arcs */}
      {arcGeos.map((l, i) => (
        <primitive key={i} object={l} />
      ))}
      <instancedMesh ref={pulses} args={[undefined, undefined, ARC_COUNT]}>
        <sphereGeometry args={[1, 10, 10]} />
        <meshBasicMaterial color="#ffd2d6" toneMapped={false} />
      </instancedMesh>
      <instancedMesh ref={targets} args={[undefined, undefined, ARC_COUNT]}>
        <sphereGeometry args={[1, 10, 10]} />
        <meshBasicMaterial color="#ff2a3d" toneMapped={false} />
      </instancedMesh>
    </group>
  );
}
