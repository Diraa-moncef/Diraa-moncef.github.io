"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import NetworkGlobe from "./NetworkGlobe";
import OrbitRings from "./OrbitRings";

function Starfield({ count = 900 }) {
  const geo = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 6 + Math.random() * 10;
      const th = Math.random() * Math.PI * 2;
      const ph = Math.acos(2 * Math.random() - 1);
      arr.set([r * Math.sin(ph) * Math.cos(th), r * Math.sin(ph) * Math.sin(th), r * Math.cos(ph)], i * 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(arr, 3));
    return g;
  }, [count]);
  return (
    <points geometry={geo}>
      <pointsMaterial color="#9a98a3" size={0.02} sizeAttenuation transparent opacity={0.5} depthWrite={false} />
    </points>
  );
}

/** Parallaxe : la caméra suit doucement le pointeur. */
function Rig({ reduced }: { reduced: boolean }) {
  const target = useRef(new THREE.Vector3());
  useFrame(({ camera, pointer }) => {
    if (reduced) return;
    target.current.set(pointer.x * 0.6, pointer.y * 0.4, camera.position.z);
    camera.position.lerp(target.current, 0.03);
    camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function HeroScene() {
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [reduced, setReduced] = useState(false);
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    setMobile(window.innerWidth < 768);
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0 });
    if (wrap.current) io.observe(wrap.current);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} className="absolute inset-0" aria-hidden>
      <Canvas
        // la boucle de rendu s'arrête quand le hero sort de l'écran
        frameloop={visible ? "always" : "never"}
        dpr={mobile ? [1, 1.5] : [1, 2]}
        camera={{ position: [0, 0, mobile ? 7.4 : 6.2], fov: 45 }}
        gl={{ antialias: !mobile, alpha: true, powerPreference: "high-performance" }}
      >
        <Suspense fallback={null}>
          <group position={mobile ? [0.9, 2.1, -1] : [1.7, 0, 0]} scale={mobile ? 0.62 : 1}>
            <NetworkGlobe reduced={reduced} />
            <OrbitRings reduced={reduced} />
          </group>
          <Starfield count={mobile ? 400 : 900} />
          <Rig reduced={reduced} />
        </Suspense>
      </Canvas>
    </div>
  );
}
