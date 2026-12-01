import React, { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from './useLandingScroll';

export interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  maxTilt?: number;
  translateZ?: number;
  glareOpacity?: number;
  disableDepthLift?: boolean;
}

export const TiltCard: React.FC<TiltCardProps> = ({
  children,
  className = '',
  innerClassName = '',
  maxTilt = 8,
  translateZ = 14,
  glareOpacity = 0.16,
  disableDepthLift = false,
}) => {
  const prefersReduced = usePrefersReducedMotion();
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const coarseQuery = window.matchMedia('(pointer: coarse)');
    setIsTouchDevice(coarseQuery.matches);
    const onChange = (e: MediaQueryListEvent) => setIsTouchDevice(e.matches);
    coarseQuery.addEventListener('change', onChange);
    return () => coarseQuery.removeEventListener('change', onChange);
  }, []);

  const canTilt = !prefersReduced && !isTouchDevice;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    const clampedX = Math.max(0, Math.min(1, x));
    const clampedY = Math.max(0, Math.min(1, y));

    const rotateY = (clampedX - 0.5) * 2 * maxTilt;
    const rotateX = (0.5 - clampedY) * 2 * maxTilt;

    setTilt({
      rotateX,
      rotateY,
      glareX: clampedX * 100,
      glareY: clampedY * 100,
    });
  };

  const handleMouseEnter = () => {
    if (!canTilt) return;
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });
  };

  const wrapperTransform = canTilt
    ? `perspective(1000px) rotateX(${tilt.rotateX.toFixed(2)}deg) rotateY(${tilt.rotateY.toFixed(2)}deg)`
    : undefined;

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: wrapperTransform,
        transformStyle: canTilt ? 'preserve-3d' : undefined,
        transition: isHovered
          ? 'transform 110ms ease-out'
          : 'transform 450ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className={`relative ${
        !disableDepthLift ? 'landing-card-depth' : ''
      } ${isTouchDevice && !prefersReduced ? 'active:scale-[0.985] transition-transform duration-200' : ''} ${className}`}
    >
      {/* Kilau (Glare) Emas Tipis Mengikuti Kursor */}
      {canTilt && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] overflow-hidden z-20 transition-opacity duration-300"
          style={{
            opacity: isHovered ? 1 : 0,
            background: `radial-gradient(circle 220px at ${tilt.glareX}% ${tilt.glareY}%, rgba(212, 166, 87, ${glareOpacity}), rgba(244, 232, 210, 0.05) 45%, transparent 72%)`,
          }}
        />
      )}

      {/* Konten Timbul (translateZ) */}
      <div
        style={{
          transform:
            canTilt && isHovered
              ? `translateZ(${translateZ}px)`
              : canTilt
              ? 'translateZ(4px)'
              : undefined,
          transition: 'transform 300ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className={`relative z-10 h-full ${innerClassName}`}
      >
        {children}
      </div>
    </div>
  );
};
