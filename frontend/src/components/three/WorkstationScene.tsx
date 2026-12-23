import React, { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface WorkstationProps {
  mouse: React.MutableRefObject<{ x: number; y: number }>;
}

function StudioCameraRig({ mouse }: WorkstationProps) {
  const { camera } = useThree();
  const targetRef = useRef(new THREE.Vector3());

  useFrame(() => {
    // Very subtle calm camera parallax preserving angled reference perspective
    targetRef.current.set(mouse.current.x * 0.25, 0.55 + mouse.current.y * 0.14, 9.4);
    camera.position.lerp(targetRef.current, 0.035);
    camera.lookAt(0, -0.35, 0);
  });

  return null;
}

function StudioWorkstation() {
  return (
    <>
      <ambientLight intensity={0.7} color="#1E2538" />
      <directionalLight position={[1.5, 6, 5]} intensity={1.15} color="#DCE6F5" />

      {/* Subtle blue ambient illumination on left wall & desk */}
      <pointLight position={[-7.5, 2.2, -1.8]} intensity={4.8} distance={20} color="#4779B8" />
      {/* Soft muted purple ambient illumination on right wall & desk */}
      <pointLight position={[7.5, 2.4, -1.8]} intensity={5.2} distance={20} color="#4C326F" />
      {/* Gentle cool screen bounce across keyboard & metallic stand */}
      <pointLight position={[0, -0.8, 2.2]} intensity={1.9} distance={12} color="#55C7E8" />

      {/* Dark matte studio desk */}
      <group position={[0, -2.8, 0]}>
        <RoundedBox args={[22, 0.34, 8.2]} radius={0.05} smoothness={2} position={[0, -0.17, 0.6]}>
          <meshStandardMaterial color="#11131A" roughness={0.48} metalness={0.35} />
        </RoundedBox>

        {/* Minimalist rectangular aluminum monitor stand (matches reference screenshot!) */}
        <group position={[0, 0, -0.55]}>
          <RoundedBox args={[2.55, 0.11, 1.55]} radius={0.03} position={[0, 0.055, 0.22]}>
            <meshStandardMaterial color="#272C3A" roughness={0.32} metalness={0.82} />
          </RoundedBox>
          <RoundedBox
            args={[0.78, 2.6, 0.2]}
            radius={0.03}
            position={[0, 1.25, -0.35]}
            rotation={[-0.08, 0, 0]}
          >
            <meshStandardMaterial color="#1F2430" roughness={0.32} metalness={0.85} />
          </RoundedBox>
        </group>

        {/* Minimal matte black keyboard */}
        <RoundedBox
          args={[3.9, 0.12, 1.25]}
          radius={0.04}
          smoothness={2}
          position={[-0.1, 0.06, 1.55]}
          rotation={[0.04, 0, 0]}
        >
          <meshStandardMaterial color="#14161F" roughness={0.46} metalness={0.55} />
        </RoundedBox>

        {/* Minimal matte wireless mouse */}
        <RoundedBox
          args={[0.56, 0.16, 0.94]}
          radius={0.08}
          smoothness={3}
          position={[2.75, 0.08, 1.62]}
        >
          <meshStandardMaterial color="#151822" roughness={0.34} metalness={0.62} />
        </RoundedBox>

        {/* Left dark metal pen holder cup with pens (matches reference photo!) */}
        <group position={[-6.0, 0.56, 0.65]}>
          <mesh>
            <cylinderGeometry args={[0.38, 0.34, 1.12, 24]} />
            <meshStandardMaterial color="#141720" roughness={0.5} metalness={0.68} />
          </mesh>
          <mesh position={[-0.1, 0.68, 0.05]} rotation={[0.08, 0, 0.18]}>
            <cylinderGeometry args={[0.04, 0.04, 0.65, 8]} />
            <meshStandardMaterial color="#2D3548" roughness={0.4} metalness={0.5} />
          </mesh>
          <mesh position={[0.08, 0.72, -0.06]} rotation={[-0.08, 0, -0.14]}>
            <cylinderGeometry args={[0.035, 0.035, 0.74, 8]} />
            <meshStandardMaterial color="#3A4258" roughness={0.4} metalness={0.5} />
          </mesh>
          <mesh position={[0.02, 0.62, 0.12]} rotation={[0.14, 0, -0.06]}>
            <cylinderGeometry args={[0.035, 0.035, 0.58, 8]} />
            <meshStandardMaterial color="#252C3D" roughness={0.4} metalness={0.6} />
          </mesh>
        </group>

        {/* Right minimalist closed hardcover notebook (matches reference photo!) */}
        <RoundedBox
          args={[2.1, 0.18, 2.7]}
          radius={0.03}
          smoothness={2}
          position={[5.75, 0.09, 0.95]}
          rotation={[0, -0.18, 0]}
        >
          <meshStandardMaterial color="#131621" roughness={0.65} metalness={0.22} />
        </RoundedBox>
      </group>
    </>
  );
}

interface WorkstationSceneProps {
  mouse: React.MutableRefObject<{ x: number; y: number }>;
}

export function WorkstationScene({ mouse }: WorkstationSceneProps) {
  const prefersReduced = useReducedMotion();
  const [webglReady, setWebglReady] = useState(true);
  const cleanupRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    try {
      const c = document.createElement('canvas');
      const gl = c.getContext('webgl') || c.getContext('experimental-webgl');
      if (!gl) setWebglReady(false);
    } catch {
      setWebglReady(false);
    }
    return () => {
      cleanupRef.current?.();
      cleanupRef.current = null;
    };
  }, []);

  // Exact calm ambient studio background: blue left (#4779B8), purple right (#4C326F), dark obsidian center (#05070D)
  const backdropStyle = {
    background:
      'radial-gradient(ellipse 52% 68% at 14% 48%, rgba(71, 121, 184, 0.34) 0%, transparent 66%), radial-gradient(ellipse 56% 72% at 88% 44%, rgba(76, 50, 111, 0.42) 0%, transparent 68%), #05070D',
  };

  if (prefersReduced || !webglReady) {
    return (
      <div
        className="absolute inset-0 pointer-events-none"
        style={backdropStyle}
        aria-hidden="true"
      />
    );
  }

  return (
    <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
      <div className="absolute inset-0" style={backdropStyle} />

      <Canvas
        camera={{ position: [0, 0.55, 9.4], fov: 44 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        style={{ position: 'relative', zIndex: 1 }}
        onCreated={({ gl }) => {
          cleanupRef.current?.();
          const canvas = gl.domElement;
          const onLost = (e: Event) => {
            e.preventDefault();
            setWebglReady(false);
          };
          const onRestored = () => setWebglReady(true);
          canvas.addEventListener('webglcontextlost', onLost, false);
          canvas.addEventListener('webglcontextrestored', onRestored, false);
          cleanupRef.current = () => {
            canvas.removeEventListener('webglcontextlost', onLost);
            canvas.removeEventListener('webglcontextrestored', onRestored);
          };
        }}
      >
        <StudioCameraRig mouse={mouse} />
        <StudioWorkstation />
      </Canvas>

      {/* Subtle soft bottom vignette */}
      <div
        className="absolute inset-x-0 bottom-0 h-16 z-[2]"
        style={{ background: 'linear-gradient(to top, #05070D 10%, transparent 100%)' }}
      />
    </div>
  );
}
