import React, { useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { DigitalSphere } from './DigitalSphere';
import { ParticleNetwork } from './ParticleNetwork';
import { FloatingNodes } from './FloatingNodes';
import { FallbackHeroBg } from './FallbackHeroBg';
import { useIsMobile, useReducedMotion } from '../../hooks/useReducedMotion';

class WebGLErrorBoundary extends React.Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; fallback: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function InteractiveRig({ mouse }: { mouse: React.MutableRefObject<{ x: number; y: number }> }) {
  const { camera } = useThree();
  const targetRef = React.useRef(new THREE.Vector3());
  const lightRef = React.useRef<THREE.PointLight>(null);

  useFrame(() => {
    targetRef.current.set(mouse.current.x * 0.5, mouse.current.y * 0.3, 7.6);
    camera.position.lerp(targetRef.current, 0.038);
    camera.lookAt(0, 0, 0);

    if (lightRef.current) {
      lightRef.current.position.x = THREE.MathUtils.lerp(
        lightRef.current.position.x,
        mouse.current.x * 6,
        0.06
      );
      lightRef.current.position.y = THREE.MathUtils.lerp(
        lightRef.current.position.y,
        mouse.current.y * 4,
        0.06
      );
    }
  });

  return <pointLight ref={lightRef} position={[0, 0, 4]} intensity={2.4} color="#21D4FD" distance={16} />;
}

export function HeroCanvas() {
  const prefersReduced = useReducedMotion();
  const isMobile = useIsMobile();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [webglReady, setWebglReady] = useState(true);
  const mouseRef = React.useRef({ x: 0, y: 0 });
  const canvasCleanupRef = React.useRef<(() => void) | null>(null);

  useEffect(() => {
    return () => {
      canvasCleanupRef.current?.();
      canvasCleanupRef.current = null;
    };
  }, []);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) setWebglReady(false);
    } catch {
      setWebglReady(false);
    }
  }, []);

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      mouseRef.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -((event.clientY / window.innerHeight) * 2 - 1);
    };
    const handleScroll = () => {
      const progress = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1);
      setScrollProgress(progress);
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  if (prefersReduced || !webglReady) {
    return <FallbackHeroBg />;
  }

  return (
    <WebGLErrorBoundary fallback={<FallbackHeroBg />}>
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {/* Balanced cosmic nebula matching #070A14 / #9747FF / #21D4FD / #E879F9 palette */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 65% 48% at 76% 24%, rgba(151,71,255,0.22) 0%, rgba(232,121,249,0.09) 42%, transparent 72%), radial-gradient(ellipse 52% 40% at 14% 84%, rgba(37,139,255,0.16) 0%, transparent 65%), radial-gradient(ellipse 42% 34% at 88% 72%, rgba(33,212,253,0.13) 0%, transparent 64%), #070A14',
          }}
        />
        <Canvas
          camera={{ position: [0, 0, 7.6], fov: isMobile ? 55 : 46 }}
          dpr={isMobile ? [1, 1.3] : [1, 1.8]}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          style={{ position: 'relative', zIndex: 1 }}
          onCreated={({ gl }) => {
            canvasCleanupRef.current?.();
            const canvas = gl.domElement;
            const handleContextLost = (e: Event) => {
              e.preventDefault();
              setWebglReady(false);
            };
            const handleContextRestored = () => {
              setWebglReady(true);
            };
            canvas.addEventListener('webglcontextlost', handleContextLost, false);
            canvas.addEventListener('webglcontextrestored', handleContextRestored, false);
            canvasCleanupRef.current = () => {
              canvas.removeEventListener('webglcontextlost', handleContextLost);
              canvas.removeEventListener('webglcontextrestored', handleContextRestored);
            };
          }}
        >
          <ambientLight intensity={0.45} />
          <pointLight position={[5, 5, 6]} intensity={2.0} color="#E879F9" />
          <pointLight position={[-6, -3, 4]} intensity={1.8} color="#9747FF" />

          <InteractiveRig mouse={mouseRef} />
          <ParticleNetwork isMobile={isMobile} />
          <DigitalSphere scrollProgress={scrollProgress} mouse={mouseRef} isMobile={isMobile} />
          <FloatingNodes isMobile={isMobile} scrollProgress={scrollProgress} />
        </Canvas>
        {/* Bottom fade into lower #070A14 sections */}
        <div
          className="absolute inset-x-0 bottom-0 h-28 z-[2]"
          style={{
            background: 'linear-gradient(to top, #070A14 18%, rgba(7,10,20,0) 100%)',
          }}
        />
      </div>
    </WebGLErrorBoundary>
  );
}
