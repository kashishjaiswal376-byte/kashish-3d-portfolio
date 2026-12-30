import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import {
  Float,
  Stars,
  Sparkles,
  Environment,
  MeshTransmissionMaterial,
  OrbitControls,
} from '@react-three/drei';
import * as THREE from 'three';

function SolarSystem({ isMobile }: { isMobile: boolean }) {
  const rootGroup = useRef<THREE.Group>(null);
  const sunRef = useRef<THREE.Mesh>(null);
  const innerOrbit = useRef<THREE.Group>(null);
  const outerOrbit = useRef<THREE.Group>(null);

 const scale = isMobile ? 0.88 : 1;
const pos: [number, number, number] = isMobile ? [0, 0, 0] : [2.1, 0.05, 0];

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const scrollProgress =
      typeof window !== 'undefined' ? Math.min(window.scrollY / 900, 1) : 0;

    if (sunRef.current) {
      sunRef.current.rotation.y += delta * 0.25;
      sunRef.current.rotation.z = Math.sin(t * 0.35) * 0.08;
    }

    if (innerOrbit.current) {
      innerOrbit.current.rotation.y = t * 0.24 + scrollProgress * 1.6;
    }

    if (outerOrbit.current) {
      outerOrbit.current.rotation.y = -t * 0.15;
      outerOrbit.current.rotation.z = Math.sin(t * 0.25) * 0.12;
    }

    if (rootGroup.current) {
      const targetX = state.pointer.y * 0.25 + scrollProgress * 0.25;
      const targetY = state.pointer.x * 0.38;
      rootGroup.current.rotation.x = THREE.MathUtils.lerp(
        rootGroup.current.rotation.x,
        targetX,
        0.05
      );
      rootGroup.current.rotation.y = THREE.MathUtils.lerp(
        rootGroup.current.rotation.y,
        targetY,
        0.05
      );
    }
  });

  return (
    <group ref={rootGroup} position={pos} scale={scale}>
      {/* 1. Large Rotating Champagne Gold & Sunset Sun */}
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.4}>
        <mesh ref={sunRef}>
          <sphereGeometry args={[1.42, 64, 64]} />
          <meshStandardMaterial
            color="#d4af37"
            emissive="#ff6b35"
            emissiveIntensity={1.15}
            roughness={0.16}
            metalness={0.88}
          />
        </mesh>

        {/* Dual Crossing Celestial Orbit Rings */}
        <mesh rotation={[Math.PI / 2.35, 0.2, 0]}>
          <torusGeometry args={[2.12, 0.02, 16, 120]} />
          <meshStandardMaterial
            color="#f3d27a"
            emissive="#ff6b35"
            emissiveIntensity={0.95}
          />
        </mesh>
        <mesh rotation={[-Math.PI / 2.8, -0.3, 0.4]}>
          <torusGeometry args={[2.45, 0.014, 16, 120]} />
          <meshStandardMaterial
            color="#d8dee9"
            emissive="#d4af37"
            emissiveIntensity={0.5}
          />
        </mesh>
      </Float>

      {/* 2. Inner Orbit: Chrome Spheres, Glass Sphere & Floating Glass Crystal */}
      <group ref={innerOrbit}>
        {/* Mirror Chrome Sphere */}
        <Float speed={2.5} floatIntensity={0.65}>
          <mesh position={[-2.5, 0.85, 0.75]}>
            <sphereGeometry args={[0.36, 48, 48]} />
            <meshStandardMaterial color="#e2e8f0" metalness={1} roughness={0.03} />
          </mesh>
        </Float>

        {/* Sunset Gold Accent Sphere */}
        <Float speed={3.1} floatIntensity={0.55}>
          <mesh position={[2.35, -1.05, -0.65]}>
            <sphereGeometry args={[0.24, 48, 48]} />
            <meshStandardMaterial
              color="#ff6b35"
              emissive="#d4af37"
              emissiveIntensity={0.6}
              metalness={0.9}
              roughness={0.12}
            />
          </mesh>
        </Float>

        {/* Transparent Refractive Glass Sphere */}
        <Float speed={2.1} floatIntensity={0.75}>
          <mesh position={[1.3, 1.48, 1.38]}>
            <sphereGeometry args={[0.42, 48, 48]} />
            <MeshTransmissionMaterial
              backside
              samples={4}
              thickness={0.5}
              chromaticAberration={0.06}
              distortion={0.14}
              color="#faf6ef"
            />
          </mesh>
        </Float>

        {/* Floating Glassmorphic Diamond Crystal */}
        <Float speed={2.8} rotationIntensity={1.2} floatIntensity={0.8}>
          <mesh position={[-1.4, -1.45, 1.35]}>
            <octahedronGeometry args={[0.34, 0]} />
            <MeshTransmissionMaterial
              backside
              samples={4}
              thickness={0.4}
              chromaticAberration={0.08}
              color="#f3d27a"
            />
          </mesh>
        </Float>
      </group>

      {/* 3. Outer Orbit: Ringed Celestial Planet */}
      <group ref={outerOrbit}>
        <group position={[-2.2, -1.25, -1.6]} rotation={[0.45, 0.25, -0.3]}>
          <mesh>
            <sphereGeometry args={[0.48, 48, 48]} />
            <meshStandardMaterial
              color="#0b1124"
              metalness={0.8}
              roughness={0.2}
              emissive="#d4af37"
              emissiveIntensity={0.22}
            />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.86, 0.036, 16, 90]} />
            <meshStandardMaterial color="#d4af37" metalness={0.95} roughness={0.15} />
          </mesh>
        </group>
      </group>

      {/* Multi-layered Particle Sparkles */}
      <Sparkles count={110} scale={7.8} size={2.4} speed={0.45} color="#f3d27a" />
      <Sparkles count={50} scale={6.5} size={1.8} speed={0.3} color="#ff6b35" />
    </group>
  );
}

export default function CelestialCanvas() {
  const isMobile = useMemo(
    () => (typeof window !== 'undefined' ? window.innerWidth < 860 : false),
    []
  );

  return (
    <div className="relative w-full h-[310px] sm:h-[360px] lg:absolute lg:inset-0 lg:h-full z-0" aria-hidden="true">

      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 6.6], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.45} />
        <pointLight position={[3, 2, 4]} intensity={3} color="#ff6b35" />
        <pointLight position={[-4, -2, -3]} intensity={1.8} color="#d4af37" />
        <Environment preset="city" />
        <Stars
          radius={55}
          depth={45}
          count={isMobile ? 1400 : 2800}
          factor={3.6}
          saturation={0.25}
          fade
          speed={0.8}
        />
        <SolarSystem isMobile={isMobile} />
        {!isMobile && (
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            maxPolarAngle={Math.PI / 1.75}
            minPolarAngle={Math.PI / 2.25}
          />
        )}
      </Canvas>
    </div>
  );
}
