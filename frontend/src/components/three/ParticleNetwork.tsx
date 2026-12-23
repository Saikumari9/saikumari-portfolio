import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface ParticleNetworkProps {
  isMobile: boolean;
}

/**
 * Renders two layered cosmic effects inspired by the reference display:
 * 1) A flowing diagonal magenta/violet/pink galaxy particle ribbon wave
 * 2) A glowing connected cyan/violet constellation network with drifting nodes
 */
export function ParticleNetwork({ isMobile }: ParticleNetworkProps) {
  const waveRef = useRef<THREE.Points>(null);
  const pointsRef = useRef<THREE.Points>(null);
  const linesRef = useRef<THREE.LineSegments>(null);

  // Create texture in effect so React StrictMode remounts always receive a live, undisposed texture
  const [glowTexture, setGlowTexture] = useState<THREE.CanvasTexture | null>(null);

  useEffect(() => {
    const size = 64;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
      grad.addColorStop(0, 'rgba(255,255,255,1)');
      grad.addColorStop(0.28, 'rgba(255,255,255,0.85)');
      grad.addColorStop(0.62, 'rgba(232,121,249,0.28)');
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, size, size);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    setGlowTexture(tex);

    return () => {
      tex.dispose();
    };
  }, []);

  const waveData = useMemo(() => {
    const count = isMobile ? 650 : 1700;
    const positions = new Float32Array(count * 3);
    const baseY = new Float32Array(count);
    const phases = new Float32Array(count);
    const colors = new Float32Array(count * 3);

    const pink = new THREE.Color('#F0ABFC');
    const magenta = new THREE.Color('#E879F9');
    const violet = new THREE.Color('#9747FF');
    const cyan = new THREE.Color('#21D4FD');
    const tmp = new THREE.Color();

    for (let i = 0; i < count; i++) {
      const u = Math.random(); // 0..1 across width
      const x = (u - 0.5) * 19;
      // S-curve diagonal wave flowing from bottom-left through center-right to top-right
      const centerCurve = Math.sin(u * Math.PI * 1.8 - 0.6) * 1.65 + (u - 0.45) * 4.4;
      const spread = (Math.random() - 0.5) * (Math.random() < 0.72 ? 1.55 : 4.2);
      const y = centerCurve + spread;
      const z = (Math.random() - 0.5) * 3.8 - 1.6;

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;
      baseY[i] = y;
      phases[i] = u * 6.2 + Math.random() * 2.0;

      const mixFactor = Math.random();
      if (mixFactor < 0.34) tmp.copy(magenta).lerp(pink, Math.random());
      else if (mixFactor < 0.72) tmp.copy(violet).lerp(magenta, Math.random() * 0.6);
      else tmp.copy(cyan).lerp(violet, Math.random() * 0.5);

      colors[i * 3] = tmp.r;
      colors[i * 3 + 1] = tmp.g;
      colors[i * 3 + 2] = tmp.b;
    }

    return { count, positions, baseY, phases, colors };
  }, [isMobile]);

  // Layer 2: Crisp glowing constellation mesh nodes & lines
  const netCount = isMobile ? 42 : 86;
  const maxDistance = isMobile ? 2.6 : 2.95;
  const maxSegments = netCount * 8;

  const netData = useMemo(() => {
    const pos = new Float32Array(netCount * 3);
    const vel = new Float32Array(netCount * 3);
    const col = new Float32Array(netCount * 3);
    const palette = [
      new THREE.Color('#E879F9'),
      new THREE.Color('#21D4FD'),
      new THREE.Color('#9747FF'),
      new THREE.Color('#60A5FA'),
    ];

    for (let i = 0; i < netCount; i++) {
      // Cluster slightly stronger toward right & bottom-left like the reference monitor
      pos[i * 3] = (Math.random() - 0.5) * 16.5;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 9.5;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 4.5 - 0.8;

      vel[i * 3] = (Math.random() - 0.5) * 0.18;
      vel[i * 3 + 1] = (Math.random() - 0.5) * 0.16;
      vel[i * 3 + 2] = (Math.random() - 0.5) * 0.08;

      const c = palette[i % palette.length];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }

    return {
      positions: pos,
      velocities: vel,
      colors: col,
      linePositions: new Float32Array(maxSegments * 6),
      lineColors: new Float32Array(maxSegments * 6),
    };
  }, [netCount, maxSegments]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    // Animate cosmic ribbon gentle breathing wave
    if (waveRef.current) {
      const attr = waveRef.current.geometry.attributes.position as THREE.BufferAttribute;
      const arr = attr.array as Float32Array;
      for (let i = 0; i < waveData.count; i++) {
        arr[i * 3 + 1] = waveData.baseY[i] + Math.sin(t * 0.45 + waveData.phases[i]) * 0.18;
      }
      attr.needsUpdate = true;
      waveRef.current.rotation.z = Math.sin(t * 0.08) * 0.03;
    }

    // Animate constellation nodes
    const { positions, velocities, colors, linePositions, lineColors } = netData;
    for (let i = 0; i < netCount; i++) {
      const i3 = i * 3;
      positions[i3] += velocities[i3] * dt;
      positions[i3 + 1] += velocities[i3 + 1] * dt;
      positions[i3 + 2] += velocities[i3 + 2] * dt;

      if (positions[i3] > 8.4 || positions[i3] < -8.4) velocities[i3] *= -1;
      if (positions[i3 + 1] > 4.9 || positions[i3 + 1] < -4.9) velocities[i3 + 1] *= -1;
      if (positions[i3 + 2] > 1.4 || positions[i3 + 2] < -3.2) velocities[i3 + 2] *= -1;
    }

    if (pointsRef.current) {
      (pointsRef.current.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
    }

    if (linesRef.current) {
      let segmentIdx = 0;
      const distSqLimit = maxDistance * maxDistance;

      for (let i = 0; i < netCount; i++) {
        if (segmentIdx >= maxSegments) break;
        const ix = positions[i * 3];
        const iy = positions[i * 3 + 1];
        const iz = positions[i * 3 + 2];

        for (let j = i + 1; j < netCount; j++) {
          if (segmentIdx >= maxSegments) break;
          const jx = positions[j * 3];
          const jy = positions[j * 3 + 1];
          const jz = positions[j * 3 + 2];

          const dx = ix - jx;
          const dy = iy - jy;
          const dz = iz - jz;
          const dSq = dx * dx + dy * dy + dz * dz;

          if (dSq < distSqLimit) {
            const alpha = (1 - Math.sqrt(dSq) / maxDistance) * 0.56;
            const idx = segmentIdx * 6;

            linePositions[idx] = ix;
            linePositions[idx + 1] = iy;
            linePositions[idx + 2] = iz;
            linePositions[idx + 3] = jx;
            linePositions[idx + 4] = jy;
            linePositions[idx + 5] = jz;

            lineColors[idx] = colors[i * 3] * alpha;
            lineColors[idx + 1] = colors[i * 3 + 1] * alpha;
            lineColors[idx + 2] = colors[i * 3 + 2] * alpha;
            lineColors[idx + 3] = colors[j * 3] * alpha;
            lineColors[idx + 4] = colors[j * 3 + 1] * alpha;
            lineColors[idx + 5] = colors[j * 3 + 2] * alpha;

            segmentIdx++;
          }
        }
      }

      const geo = linesRef.current.geometry;
      geo.setDrawRange(0, segmentIdx * 2);
      (geo.attributes.position as THREE.BufferAttribute).needsUpdate = true;
      (geo.attributes.color as THREE.BufferAttribute).needsUpdate = true;
    }
  });

  return (
    <group>
      {/* Sweeping Galaxy Particle Wave Ribbon */}
      <points ref={waveRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[waveData.positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[waveData.colors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          key={glowTexture ? 'textured' : 'plain'}
          map={glowTexture || undefined}
          size={isMobile ? 0.17 : 0.16}
          vertexColors
          transparent
          opacity={0.9}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Constellation Glowing Star Nodes */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[netData.positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[netData.colors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          key={glowTexture ? 'node-textured' : 'node-plain'}
          map={glowTexture || undefined}
          size={isMobile ? 0.3 : 0.28}
          vertexColors
          transparent
          opacity={0.95}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Constellation Connection Lines */}
      <lineSegments ref={linesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[netData.linePositions, 3]} />
          <bufferAttribute attach="attributes-color" args={[netData.lineColors, 3]} />
        </bufferGeometry>
        <lineBasicMaterial
          vertexColors
          transparent
          opacity={0.78}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>
    </group>
  );
}
