import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

interface DigitalSphereProps {
  scrollProgress: number;
  mouse: React.MutableRefObject<{ x: number; y: number }>;
  isMobile: boolean;
}

/**
 * Real interactive Three.js 3D geometric sculpture with morphing core,
 * geodesic shell, Fibonacci lattice points, orbital rings, and
 * smooth mouse-responsive rotation + scroll-linked transformation.
 */
export function DigitalSphere({ scrollProgress, mouse, isMobile }: DigitalSphereProps) {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const shellRef = useRef<THREE.Mesh>(null);
  const pointsRef = useRef<THREE.Points>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const scaleVecRef = useRef(new THREE.Vector3(1, 1, 1));

  const haloPoints = useMemo(() => {
    const count = isMobile ? 160 : 320;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const pink = new THREE.Color('#E879F9');
    const cyan = new THREE.Color('#21D4FD');
    const violet = new THREE.Color('#9747FF');

    for (let i = 0; i < count; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 1.72 + Math.sin(i * 1.3) * 0.06;
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.cos(phi);
      positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);

      const c = i % 3 === 0 ? cyan : i % 3 === 1 ? violet : pink;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    return { positions, colors };
  }, [isMobile]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    if (groupRef.current) {
      const baseScale = isMobile ? 0.62 : 0.92;
      const targetScale = baseScale * (1 - scrollProgress * 0.28);
      scaleVecRef.current.set(targetScale, targetScale, targetScale);
      groupRef.current.scale.lerp(scaleVecRef.current, 0.08);
      // Mouse-responsive 3D rotation
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        mouse.current.x * 0.55 + scrollProgress * 1.4,
        0.05
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -mouse.current.y * 0.35 + scrollProgress * 0.5,
        0.05
      );
      const baseY = 1.55;
      groupRef.current.position.y = baseY + Math.sin(t * 0.55) * 0.14 - scrollProgress * 0.8;
    }

    if (coreRef.current) {
      coreRef.current.rotation.y += dt * 0.2;
    }
    if (shellRef.current) {
      shellRef.current.rotation.y -= dt * 0.14;
      shellRef.current.rotation.x += dt * 0.06;
    }
    if (pointsRef.current) {
      pointsRef.current.rotation.y += dt * 0.09;
    }
    if (ring1Ref.current) ring1Ref.current.rotation.z += dt * 0.28;
    if (ring2Ref.current) ring2Ref.current.rotation.y -= dt * 0.22;
    if (ring3Ref.current) ring3Ref.current.rotation.z -= dt * 0.18;
  });

  if (isMobile) return null;

  return (
    <group
      ref={groupRef}
      position={[5.1, 1.55, -2.6]}
    >
      <Float speed={1.25} rotationIntensity={0.18} floatIntensity={0.28}>
        {/* Morphing glowing core */}
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[0.86, 3]} />
          <MeshDistortMaterial
            color="#9747FF"
            emissive="#258BFF"
            emissiveIntensity={0.48}
            roughness={0.22}
            metalness={0.78}
            distort={0.25}
            speed={1.5}
            transparent
            opacity={0.56}
          />
        </mesh>

        {/* Inner wireframe accent */}
        <mesh>
          <octahedronGeometry args={[1.22, 1]} />
          <meshBasicMaterial color="#E879F9" wireframe transparent opacity={0.24} />
        </mesh>

        {/* Outer geodesic wireframe shell */}
        <mesh ref={shellRef}>
          <icosahedronGeometry args={[1.56, 2]} />
          <meshBasicMaterial color="#21D4FD" wireframe transparent opacity={0.20} />
        </mesh>

        {/* Fibonacci lattice luminous nodes */}
        <points ref={pointsRef}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[haloPoints.positions, 3]} />
            <bufferAttribute attach="attributes-color" args={[haloPoints.colors, 3]} />
          </bufferGeometry>
          <pointsMaterial
            size={isMobile ? 0.055 : 0.05}
            vertexColors
            transparent
            opacity={0.85}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </points>

        {/* Three counter-rotating orbital rings */}
        <mesh ref={ring1Ref} rotation={[Math.PI / 2.3, 0.25, 0]}>
          <torusGeometry args={[2.05, 0.016, 16, 100]} />
          <meshBasicMaterial color="#21D4FD" transparent opacity={0.48} />
        </mesh>
        <mesh ref={ring2Ref} rotation={[Math.PI / 3, -0.45, 0.3]}>
          <torusGeometry args={[2.38, 0.012, 16, 100]} />
          <meshBasicMaterial color="#9747FF" transparent opacity={0.42} />
        </mesh>
        <mesh ref={ring3Ref} rotation={[-Math.PI / 4, 0.55, 0.1]}>
          <torusGeometry args={[2.72, 0.008, 16, 100]} />
          <meshBasicMaterial color="#E879F9" transparent opacity={0.28} />
        </mesh>
      </Float>
    </group>
  );
}
