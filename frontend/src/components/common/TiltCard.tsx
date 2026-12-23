import React, { useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  glowColor?: string;
}

/**
 * Reusable interactive 3D tilt container with cursor-following subtle rim spotlight.
 */
export function TiltCard({
  children,
  className = '',
  maxTilt = 8,
  glowColor = 'rgba(33, 212, 253, 0.16)',
}: TiltCardProps) {
  const prefersReduced = useReducedMotion();
  const [state, setState] = useState({ rx: 0, ry: 0, mx: 50, my: 50, active: false });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setState({
      rx: (0.5 - py) * maxTilt * 2,
      ry: (px - 0.5) * maxTilt * 2,
      mx: px * 100,
      my: py * 100,
      active: true,
    });
  };

  const handleLeave = () => {
    setState((prev) => ({ ...prev, rx: 0, ry: 0, active: false }));
  };

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        transform:
          prefersReduced || !state.active
            ? undefined
            : `perspective(950px) rotateX(${state.rx}deg) rotateY(${state.ry}deg)`,
        transition: state.active ? 'transform 0.08s ease-out' : 'transform 0.42s ease-out',
      }}
      className={`relative ${className}`}
    >
      {/* Dynamic cursor-tracked soft radial sheen */}
      {!prefersReduced && (
        <div
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 z-[1]"
          style={{
            opacity: state.active ? 1 : 0,
            background: `radial-gradient(320px circle at ${state.mx}% ${state.my}%, ${glowColor}, transparent 70%)`,
          }}
          aria-hidden="true"
        />
      )}
      {children}
    </div>
  );
}
