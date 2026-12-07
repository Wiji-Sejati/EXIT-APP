import React, { useEffect, useRef, useState } from 'react';

export interface DepthCardProps {
  children: React.ReactNode;
  className?: string;
  surfaceClassName?: string;
  innerClassName?: string;
  maxTilt?: number;
  variant?: 'light' | 'navy';
  disableHoverLift?: boolean;
}

/**
 * Kartu 3D modern untuk dashboard & auth:
 * - Layered shadow + tepi atas bercahaya tipis
 * - Hover naik 4px & tilt maks 4 derajat HANYA pada lapisan latar (z-0)
 * - Lapisan teks (z-10) tetap datar & tajam, transform: none saat tidak di-hover
 * - Nonaktif otomatis di perangkat sentuh (HP) & prefers-reduced-motion
 */
export const DepthCard: React.FC<DepthCardProps> = ({
  children,
  className = '',
  surfaceClassName = 'bg-surface border border-border',
  innerClassName = '',
  maxTilt = 4,
  variant = 'light',
  disableHoverLift = false,
}) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [isTouchOrMobile, setIsTouchOrMobile] = useState(false);
  const [prefersReduced, setPrefersReduced] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;

    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const coarseMq = window.matchMedia('(pointer: coarse)');
    const checkViewport = () =>
      setIsTouchOrMobile(coarseMq.matches || window.innerWidth < 768);

    setPrefersReduced(motionMq.matches);
    checkViewport();

    const onMotion = (e: MediaQueryListEvent) => setPrefersReduced(e.matches);
    motionMq.addEventListener('change', onMotion);
    coarseMq.addEventListener('change', checkViewport);
    window.addEventListener('resize', checkViewport, { passive: true });

    return () => {
      motionMq.removeEventListener('change', onMotion);
      coarseMq.removeEventListener('change', checkViewport);
      window.removeEventListener('resize', checkViewport);
    };
  }, []);

  const canTilt = !prefersReduced && !isTouchOrMobile && !disableHoverLift;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const y = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));

    setTilt({
      rotateY: (x - 0.5) * 2 * maxTilt,
      rotateX: (0.5 - y) * 2 * maxTilt,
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

  const bgTransform =
    canTilt && isHovered
      ? `perspective(1000px) rotateX(${tilt.rotateX.toFixed(2)}deg) rotateY(${tilt.rotateY.toFixed(2)}deg) translateY(-4px)`
      : 'none';

  const restShadow =
    variant === 'navy'
      ? '0 4px 12px rgba(11, 27, 51, 0.25), 0 14px 30px rgba(11, 27, 51, 0.22), inset 0 1px 0 rgba(201, 162, 77, 0.35)'
      : '0 2px 6px rgba(11, 27, 51, 0.04), 0 10px 24px rgba(11, 27, 51, 0.05), inset 0 1px 0 rgba(201, 162, 77, 0.28)';

  const hoverShadow =
    variant === 'navy'
      ? '0 10px 24px rgba(11, 27, 51, 0.35), 0 22px 42px rgba(11, 27, 51, 0.28), inset 0 1px 0 rgba(201, 162, 77, 0.55)'
      : '0 6px 14px rgba(11, 27, 51, 0.06), 0 18px 34px rgba(11, 27, 51, 0.09), inset 0 1px 0 rgba(201, 162, 77, 0.55)';

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`relative rounded-lg ${className}`}
    >
      {/* Lapisan Latar & Shadow Berlapis (z-0) */}
      <div
        aria-hidden="true"
        style={{
          transform: bgTransform,
          willChange: canTilt && isHovered ? 'transform' : 'auto',
          boxShadow: canTilt && isHovered ? hoverShadow : restShadow,
          borderColor:
            canTilt && isHovered ? 'rgba(201, 162, 77, 0.55)' : undefined,
          transition: isHovered
            ? 'transform 110ms ease-out, box-shadow 260ms ease-out, border-color 240ms ease-out'
            : 'transform 380ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 320ms ease-out, border-color 280ms ease-out',
        }}
        className={`absolute inset-0 rounded-lg overflow-hidden pointer-events-none z-0 ${surfaceClassName}`}
      >
        {canTilt && (
          <div
            className="absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: isHovered ? 1 : 0,
              background: `radial-gradient(circle 200px at ${tilt.glareX}% ${tilt.glareY}%, rgba(201, 162, 77, 0.12), transparent 72%)`,
            }}
          />
        )}
      </div>

      {/* Lapisan Teks Datar & Tajam (z-10) */}
      <div
        style={{
          transform: canTilt && isHovered ? 'translateY(-4px)' : 'none',
          transition: 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className={`relative z-10 h-full ${innerClassName}`}
      >
        {children}
      </div>
    </div>
  );
};
