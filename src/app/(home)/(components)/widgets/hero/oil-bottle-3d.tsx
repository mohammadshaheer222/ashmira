"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import type { Group, Mesh } from "three";

const ORB_POSITIONS: Array<{
  pos: [number, number, number];
  scale: number;
  speed: number;
  offset: number;
}> = [
  { pos: [-3.8, 1.8, -1.5], scale: 0.22, speed: 0.7, offset: 0 },
  { pos: [3.6, -1.5, -1.2], scale: 0.26, speed: 0.6, offset: 1.4 },
  { pos: [-2.6, -1.9, -2.0], scale: 0.16, speed: 0.85, offset: 2.6 },
  { pos: [2.8, 2.0, -2.2], scale: 0.18, speed: 0.75, offset: 3.8 },
  { pos: [0.2, 2.3, -2.8], scale: 0.14, speed: 0.9, offset: 5.1 },
  { pos: [-0.4, -2.2, -2.4], scale: 0.15, speed: 0.65, offset: 0.9 },
];

function FloatingGoldenDrop({
  pos,
  scale,
  speed,
  offset,
}: {
  pos: [number, number, number];
  scale: number;
  speed: number;
  offset: number;
}) {
  const meshRef = useRef<Mesh>(null);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const t = clock.getElapsedTime() * speed + offset;
    meshRef.current.position.y = pos[1] + Math.sin(t) * 0.28;
    meshRef.current.position.x = pos[0] + Math.cos(t * 0.7) * 0.14;
    meshRef.current.rotation.x = t * 0.35;
    meshRef.current.rotation.y = t * 0.5;
  });

  return (
    <mesh ref={meshRef} position={pos} scale={scale}>
      <icosahedronGeometry args={[1, 2]} />
      <meshStandardMaterial
        color="#FFE033"
        emissive="#FFE033"
        emissiveIntensity={0.28}
        roughness={0.25}
        metalness={0.65}
        transparent
        opacity={0.42}
      />
    </mesh>
  );
}

function SceneRig() {
  const groupRef = useRef<Group>(null);

  useFrame(({ pointer }) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += (pointer.x * 0.18 - groupRef.current.rotation.y) * 0.04;
    groupRef.current.rotation.x += (-pointer.y * 0.12 - groupRef.current.rotation.x) * 0.04;
  });

  return (
    <group ref={groupRef}>
      <ambientLight intensity={0.8} />
      <directionalLight position={[4, 5, 4]} intensity={1.6} color="#FFE033" />
      <pointLight position={[-4, -3, 2]} intensity={0.9} color="#17AA5C" />
      {ORB_POSITIONS.map((orb, idx) => (
        <FloatingGoldenDrop key={idx} {...orb} />
      ))}
    </group>
  );
}

export default function HeroAmbient3D() {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 opacity-75">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5.5], fov: 45 }}
        gl={{ alpha: true, antialias: true }}
      >
        <SceneRig />
      </Canvas>
    </div>
  );
}
