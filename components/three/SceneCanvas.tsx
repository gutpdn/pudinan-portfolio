"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, AdaptiveDpr } from "@react-three/drei";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

function Particles({ count }: { count: number }) {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 16;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 14;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    return arr;
  }, [count]);

  useFrame((_, d) => {
    if (!ref.current) return;
    ref.current.rotation.y += d * 0.018;
    ref.current.rotation.x += d * 0.005;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        color="#9a86ff"
        transparent
        opacity={0.55}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function HeroSphere({
  mobile,
  mouse,
}: {
  mobile: boolean;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  mouse: React.RefObject<{ x: number; y: number }>;
}) {
  const group = useRef<THREE.Group>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const mat = useRef<any>(null);

  useFrame((_, d) => {
    const t = Math.min(
      window.scrollY / Math.max(window.innerHeight, 1),
      1
    );
    if (group.current) {
      group.current.rotation.y += d * 0.12;
      group.current.rotation.x = THREE.MathUtils.lerp(
        group.current.rotation.x,
        mouse.current.y * 0.25,
        0.05
      );
      group.current.position.y = THREE.MathUtils.lerp(
        group.current.position.y,
        mouse.current.y * 0.3,
        0.05
      );
      const base = mobile ? 0.85 : 1.2;
      group.current.scale.setScalar(base * THREE.MathUtils.lerp(1, 0.5, t));
    }
    if (mat.current) mat.current.opacity = 1 - t;
  });

  return (
    <group ref={group} position={mobile ? [0, 1.2, 0] : [1.7, 0, 0]}>
      <Float speed={1.4} rotationIntensity={0.5} floatIntensity={0.7}>
        <mesh>
          <sphereGeometry args={[1.1, 96, 96]} />
          <MeshDistortMaterial
            ref={mat}
            color="#7a5cff"
            emissive="#3a1a8a"
            emissiveIntensity={0.55}
            roughness={0.22}
            metalness={0.25}
            distort={mobile ? 0.3 : 0.45}
            speed={2}
            transparent
          />
        </mesh>
      </Float>
    </group>
  );
}

export default function SceneCanvas({ mobile }: { mobile: boolean }) {
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <Canvas
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      dpr={[1, mobile ? 1.5 : 2]}
      camera={{ position: [0, 0, 5], fov: 45 }}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
      }}
    >
      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 3, 5]} intensity={1.2} />
      <pointLight position={[-4, -2, -2]} color="#c46cff" intensity={2.4} />
      <Particles count={mobile ? 90 : 190} />
      <HeroSphere mobile={mobile} mouse={mouse} />
      <AdaptiveDpr pixelated />
    </Canvas>
  );
}
