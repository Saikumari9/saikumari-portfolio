import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

interface FloatingNodesProps {
  isMobile: boolean;
  scrollProgress: number;
}

/**
 * Floating 3D geometric wireframe structures providing subtle depth & parallax.
 */
export function FloatingNodes({ isMobile, scrollProgress }: FloatingNodesProps) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (!groupRef.current) return;
    groupRef.current.rotation.y = scrollProgress * 0.4;
    groupRef.current.children.forEach((child, idx) => {
      child.rotation.x += dt * (0.18 + idx * 0.04);
      child.rotation.y += dt * (0.14 + idx * 0.03);
    });
  });

  if (isMobile) return null;

  return (
    <group ref={groupRef}>
      <Float speed={1.1} floatIntensity={0.35} rotationIntensity={0.2}>
        <mesh position={[-5.6, 2.2, -3.2]}>
          <octahedronGeometry args={[0.42, 0]} />
          <meshBasicMaterial color="#9747FF" wireframe transparent opacity={0.32} />
        </mesh>
      </Float>

      <Float speed={1.3} floatIntensity={0.42} rotationIntensity={0.18}>
        <mesh position={[-4.5, -2.4, -2.8]}>
          <dodecahedronGeometry args={[0.36, 0]} />
          <meshBasicMaterial color="#21D4FD" wireframe transparent opacity={0.28} />
        </mesh>
      </Float>

      <Float speed={0.95} floatIntensity={0.3} rotationIntensity={0.25}>
        <mesh position={[5.4, -2.0, -3.4]}>
          <torusGeometry args={[0.42, 0.09, 10, 28]} />
          <meshBasicMaterial color="#E879F9" wireframe transparent opacity={0.26} />
        </mesh>
      </Float>

      <Float speed={1.15} floatIntensity={0.32} rotationIntensity={0.15}>
        <mesh position={[0.4, 3.0, -3.8]}>
          <tetrahedronGeometry args={[0.34, 0]} />
          <meshBasicMaterial color="#258BFF" wireframe transparent opacity={0.28} />
        </mesh>
      </Float>
    </group>
  );
}
