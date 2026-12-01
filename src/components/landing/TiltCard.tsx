import React, { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from './useLandingScroll';

export interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  surfaceClassName?: string;
  innerClassName?: string;
  maxTilt?: number;
  glareOpacity?: number;
  variant?: 'light' | 'navy';
}

/**
 * Kartu 3D interaktif yang memisahkan lapisan latar miring (z-0)
 * dari lapisan konten teks datar (z-10) agar teks selalu tajam.
 */
export const TiltCard: React.FC<TiltCardProps> = ({
  children,
  className = '',
  surfaceClassName = 'bg-surface border border-border',
  innerClassName = '',
  maxTilt = 6,
  glareOpacity = 0.16,
  variant = 'light',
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
    const x = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const y = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));

    // Hanya rotateX/rotateY kecil (tanpa scale)
    const rotateY = (x - 0.5) * 2 * maxTilt;
    const rotateX = (0.5 - y) * 2 * maxTilt;

    setTilt({
      rotateX,
      rotateY,
      glareX: Math.round(x * 100),
      glareY: Math.round(y * 100),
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

  // Saat kursor tidak di atas kartu, kembalikan transform ke "none" dan lepas will-change
  const bgTransform =
    canTilt && isHovered
      ? `perspective(1000px) rotateX(${tilt.rotateX.toFixed(2)}deg) rotateY(${tilt.rotateY.toFixed(2)}deg) translateY(-4px)`
      : 'none';

  const restShadow =
    variant === 'navy'
      ? '0 10px 28px rgba(5, 20, 39, 0.42), 0 0 20px rgba(212, 166, 87, 0.10)'
      : '0 2px 6px rgba(8, 31, 59, 0.05), 0 8px 20px rgba(8, 31, 59, 0.06)';

  const hoverShadow =
    variant === 'navy'
      ? '0 18px 36px rgba(5, 20, 39, 0.52), 0 0 26px rgba(212, 166, 87, 0.22)'
      : '0 8px 16px rgba(8, 31, 59, 0.08), 0 18px 34px rgba(8, 31, 59, 0.11), 0 0 0 1px rgba(212, 166, 87, 0.28)';

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`landing-tilt-wrapper relative rounded-lg ${
        isTouchDevice && !prefersReduced
          ? 'active:translate-y-0.5 transition-transform duration-150'
          : ''
      } ${className}`}
    >
      {/* Lapisan Latar Kartu (terpisah di z-0): menerima tilt 3D, border glow, dan glare */}
      <div
        aria-hidden="true"
        style={{
          transform: bgTransform,
          willChange: canTilt && isHovered ? 'transform' : 'auto',
          boxShadow: canTilt && isHovered ? hoverShadow : restShadow,
          borderColor:
            canTilt && isHovered
              ? 'rgba(212, 166, 87, 0.55)'
              : undefined,
          transition: isHovered
            ? 'transform 110ms ease-out, box-shadow 260ms ease-out, border-color 240ms ease-out'
            : 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 350ms ease-out, border-color 300ms ease-out',
        }}
        className={`absolute inset-0 rounded-lg overflow-hidden pointer-events-none z-0 ${surfaceClassName}`}
      >
        {/* Kilau / Spotlight Emas Tipis di belakang teks */}
        {canTilt && (
          <div
            className="absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: isHovered ? 1 : 0,
              background: `radial-gradient(circle 220px at ${tilt.glareX}% ${tilt.glareY}%, rgba(212, 166, 87, ${glareOpacity}), rgba(244, 232, 210, 0.05) 48%, transparent 74%)`,
            }}
          />
        )}
      </div>

      {/* Lapisan Teks & Konten (z-10): selalu datar tanpa transform 3D atau scale agar huruf tajam */}
      <div
        style={{
          transform: canTilt && isHovered ? 'translateY(-4px)' : 'none',
          transition: 'transform 280ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className={`relative z-10 h-full ${innerClassName}`}
      >
        {children}
      </div>
    </div>
  );
};
