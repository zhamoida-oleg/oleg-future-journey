"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Line, Stars, Text } from "@react-three/drei";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";

function Tunnel({ progress }: { progress: number }) {
  const group = useRef<THREE.Group>(null);
  const rings = useMemo(() => Array.from({ length: 42 }, (_, i) => i), []);
  useFrame(() => {
    if (!group.current) return;
    group.current.position.z = progress * 48;
    group.current.rotation.z = progress * 0.6;
  });
  return (
    <group ref={group}>
      {rings.map((i) => (
        <mesh key={i} position={[0, 0, -i * 2.4]} rotation={[0, 0, i * 0.12]}>
          <torusGeometry args={[3.3 + Math.sin(i) * 0.25, 0.012, 8, 96]} />
          <meshBasicMaterial color={i % 3 === 0 ? "#66e3ff" : i % 3 === 1 ? "#8b5cf6" : "#42ffbf"} transparent opacity={0.45} />
        </mesh>
      ))}
    </group>
  );
}

function Nodes({ progress }: { progress: number }) {
  const group = useRef<THREE.Group>(null);
  const nodes = useMemo(() => Array.from({ length: 34 }, (_, i) => ({
    x: Math.sin(i * 1.8) * (2.2 + (i % 4) * .35),
    y: Math.cos(i * 1.3) * (1.25 + (i % 3) * .3),
    z: -i * 2.8 - 3,
    s: .08 + (i % 4) * .025
  })), []);
  useFrame((state) => {
    if (!group.current) return;
    group.current.position.z = progress * 55;
    group.current.rotation.y = Math.sin(state.clock.elapsedTime * .2) * .1;
  });
  return <group ref={group}>{nodes.map((n, i) => <Float key={i} speed={1.2} rotationIntensity={1} floatIntensity={0.8}><mesh position={[n.x,n.y,n.z]}><octahedronGeometry args={[n.s,0]} /><meshStandardMaterial color={i%2?"#66e3ff":"#8b5cf6"} emissive={i%2?"#0077ff":"#4c1d95"} emissiveIntensity={1.2} /></mesh></Float>)}</group>;
}

function StationLabels({ progress }: { progress: number }) {
  const group = useRef<THREE.Group>(null);
  const labels = ["STRATEGY", "GROWTH", "SEO", "SAAS", "PRODUCT", "CONTACT"];
  useFrame(() => { if (group.current) group.current.position.z = progress * 48; });
  return <group ref={group}>{labels.map((l, i)=><Text key={l} position={[i%2?2.7:-2.7, i%2?.9:-.9, -i*8-8]} fontSize={0.16} color="#bff5ff" anchorX="center" anchorY="middle">{l}</Text>)}</group>;
}

function CameraRig({ progress }: { progress: number }) {
  useFrame(({ camera }) => {
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, 5 - progress * 18, 0.045);
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, Math.sin(progress * 8) * .35, 0.04);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, Math.cos(progress * 7) * .18, 0.04);
    camera.lookAt(0, 0, camera.position.z - 6);
  });
  return null;
}

export function JourneyScene({ progress }: { progress: number }) {
  return (
    <div className="fixed inset-0 z-0">
      <Canvas camera={{ position: [0,0,5], fov: 62 }} dpr={[1,1.5]} gl={{ antialias: true, alpha: true }}>
        <color attach="background" args={["#03040a"]} />
        <ambientLight intensity={0.35} />
        <pointLight position={[2,2,2]} intensity={2.1} color="#66e3ff" />
        <pointLight position={[-3,-1,-6]} intensity={1.5} color="#8b5cf6" />
        <Suspense fallback={null}>
          <CameraRig progress={progress} />
          <Tunnel progress={progress} />
          <Nodes progress={progress} />
          <StationLabels progress={progress} />
          <Stars radius={80} depth={60} count={1600} factor={2.4} fade speed={0.35} />
        </Suspense>
      </Canvas>
    </div>
  );
}
