import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

function RotatingOctahedronStar() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.9;
      meshRef.current.rotation.x += delta * 0.35;
    }
  });

  return (
    <Float speed={2.5} floatIntensity={0.5}>
      <mesh ref={meshRef}>
        <octahedronGeometry args={[1.25, 0]} />
        <meshStandardMaterial
          color="#d4af37"
          emissive="#ff6b35"
          emissiveIntensity={0.95}
          metalness={0.9}
          roughness={0.15}
        />
      </mesh>
      <Sparkles count={35} scale={3.5} size={2} color="#f3d27a" />
    </Float>
  );
}

export default function FooterStar() {
  return (
    <div className="w-28 h-28 mx-auto" aria-hidden="true">
      <Canvas camera={{ position: [0, 0, 3.8], fov: 45 }} gl={{ alpha: true }}>
        <ambientLight intensity={0.6} />
        <pointLight position={[3, 3, 3]} intensity={2.5} color="#ff6b35" />
        <RotatingOctahedronStar />
      </Canvas>
    </div>
  );
}
