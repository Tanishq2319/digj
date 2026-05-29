"use client";

import { useEffect, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

// Procedural city skyline
function CityBuildings({ scrollProgress }: { scrollProgress: React.MutableRefObject<number> }) {
  const groupRef = useRef<THREE.Group>(null);

  const buildings = useRef<{ x: number; z: number; h: number; w: number; d: number }[]>([]);
  if (buildings.current.length === 0) {
    // Deterministic building layout
    const layout = [
      { x: -8, z: -5, h: 6, w: 1.2, d: 1.2 },
      { x: -5, z: -3, h: 9, w: 1.5, d: 1.5 },
      { x: -2, z: -6, h: 12, w: 1.8, d: 1.8 },
      { x: 1, z: -4, h: 15, w: 2, d: 2 },
      { x: 4, z: -5, h: 10, w: 1.6, d: 1.6 },
      { x: 7, z: -3, h: 7, w: 1.3, d: 1.3 },
      { x: -6, z: 1, h: 5, w: 1, d: 1 },
      { x: -3, z: 2, h: 8, w: 1.4, d: 1.4 },
      { x: 0, z: 0, h: 11, w: 1.7, d: 1.7 },
      { x: 3, z: 1, h: 13, w: 1.9, d: 1.9 },
      { x: 6, z: 2, h: 6, w: 1.2, d: 1.2 },
      { x: -9, z: 3, h: 4, w: 1, d: 1 },
      { x: 9, z: -1, h: 8, w: 1.4, d: 1.4 },
      { x: -4, z: -9, h: 10, w: 1.6, d: 1.6 },
      { x: 5, z: -8, h: 14, w: 2, d: 2 },
    ];
    buildings.current = layout;
  }

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    // Slow rotation
    groupRef.current.rotation.y = Math.sin(t * 0.05) * 0.15;
    // Zoom in on scroll
    const progress = scrollProgress.current;
    groupRef.current.position.z = progress * 12;
    groupRef.current.position.y = -2 - progress * 3;
  });

  return (
    <group ref={groupRef}>
      {buildings.current.map((b, i) => (
        <mesh key={i} position={[b.x, b.h / 2 - 4, b.z]}>
          <boxGeometry args={[b.w, b.h, b.d]} />
          <meshStandardMaterial
            color={i % 3 === 0 ? "#1a2d4a" : i % 3 === 1 ? "#0d1c30" : "#152338"}
            emissive={i % 2 === 0 ? "#C9A84C" : "#1a3060"}
            emissiveIntensity={0.08}
            roughness={0.4}
            metalness={0.6}
          />
        </mesh>
      ))}
      {/* Ground plane */}
      <mesh position={[0, -4, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[60, 60]} />
        <meshStandardMaterial color="#050d1a" roughness={0.9} />
      </mesh>
    </group>
  );
}

function Scene({ scrollProgress }: { scrollProgress: React.MutableRefObject<number> }) {
  const { camera } = useThree();

  useEffect(() => {
    camera.position.set(0, 4, 22);
    camera.lookAt(0, 0, 0);
  }, [camera]);

  return (
    <>
      <ambientLight intensity={0.4} color="#1a3060" />
      <directionalLight position={[10, 20, 10]} intensity={1.2} color="#C9A84C" />
      <directionalLight position={[-10, 5, -10]} intensity={0.5} color="#4080ff" />
      <pointLight position={[0, 10, 0]} intensity={0.8} color="#ffffff" />
      <fog attach="fog" args={["#0A1628", 20, 60]} />
      <CityBuildings scrollProgress={scrollProgress} />
    </>
  );
}

export function CityScene({ scrollProgress }: { scrollProgress: React.MutableRefObject<number> }) {
  return (
    <Canvas
      camera={{ fov: 60 }}
      gl={{ antialias: true, alpha: true }}
      style={{ position: "absolute", inset: 0 }}
    >
      <Scene scrollProgress={scrollProgress} />
    </Canvas>
  );
}
