import React from 'react';

export type SectionBackgroundVariant =
  | 'hero'
  | 'cara-kerja'
  | 'fitur'
  | 'faq'
  | 'about-us'
  | 'kebijakan-privasi';

export interface SectionBackgroundProps {
  variant: SectionBackgroundVariant;
  scrollProgress?: number;
  pointerOffset?: { x: number; y: number };
  isMobile?: boolean;
  prefersReducedMotion?: boolean;
}

/**
 * Lapisan latar belakang dekoratif ringan berbasis CSS transform & opacity
 * khusus untuk tiap section di Landing Page (navy & gold palette only).
 */
export const SectionBackground: React.FC<SectionBackgroundProps> = ({
  variant,
  scrollProgress = 0,
  pointerOffset = { x: 0, y: 0 },
  isMobile = false,
  prefersReducedMotion = false,
}) => {
  const enableParallax = !isMobile && !prefersReducedMotion;

  if (variant === 'hero') {
    const parallaxOffset = enableParallax ? Math.round(scrollProgress * 26) : 0;
    const pointerX = enableParallax ? Math.round(pointerOffset.x * -8) : 0;
    const pointerY = enableParallax ? Math.round(pointerOffset.y * -6) : 0;

    return (
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none z-0"
        aria-hidden="true"
      >
        {/* Perspective Grid Garis Tipis Berperspektif yang Bergeser Pelan */}
        <div
          className="landing-heavy-mobile-hide absolute inset-x-0 -bottom-10 h-[55%] opacity-[0.12]"
          style={{
            perspective: '420px',
          }}
        >
          <div
            className="w-full h-[180%] -mt-10 landing-grid-drift"
            style={{
              transform: 'rotateX(62deg)',
              backgroundImage:
                'linear-gradient(to right, rgba(212, 166, 87, 0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(212, 166, 87, 0.45) 1px, transparent 1px)',
              backgroundSize: '48px 48px',
              maskImage: 'linear-gradient(to top, rgba(0,0,0,0.85) 15%, transparent 90%)',
              WebkitMaskImage:
                'linear-gradient(to top, rgba(0,0,0,0.85) 15%, transparent 90%)',
            }}
          />
        </div>

        {/* Ambient Golden Glow Besar yang Berpindah Perlahan */}
        <div
          className="landing-glow-drift absolute -top-24 right-[8%] w-[420px] h-[420px] rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(212, 166, 87, 0.24) 0%, rgba(212, 166, 87, 0.06) 45%, transparent 72%)',
          }}
        />
        <div
          className="landing-heavy-mobile-hide landing-glow-drift absolute -bottom-28 left-[5%] w-[360px] h-[360px] rounded-full"
          style={{
            animationDelay: '5s',
            background:
              'radial-gradient(circle, rgba(244, 232, 210, 0.14) 0%, rgba(212, 166, 87, 0.04) 50%, transparent 74%)',
          }}
        />

        {/* Kurva Sweep Gold + Subtle Scroll & Pointer Parallax */}
        <div
          className="absolute inset-0 opacity-75 landing-svg-drift"
          style={
            enableParallax
              ? {
                  transform: `translate3d(${pointerX}px, ${pointerY + parallaxOffset}px, 0)`,
                  transition: 'transform 280ms ease-out',
                }
              : undefined
          }
        >
          <svg
            className="w-full h-full object-cover"
            viewBox="0 0 1200 600"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
          >
            <path
              d="M-100 350 C 300 150, 600 550, 1300 200"
              className="stroke-gold"
              strokeWidth="2.5"
              strokeOpacity="0.52"
            />
            <path
              d="M-50 400 C 350 200, 650 600, 1350 250"
              className="stroke-gold"
              strokeWidth="1.5"
              strokeOpacity="0.26"
            />
            <circle
              cx="1000"
              cy="250"
              r="220"
              className="stroke-gold"
              strokeWidth="1"
              strokeOpacity="0.18"
            />
          </svg>
        </div>

        {/* Partikel Emas Melayang (Desktop/Tablet) */}
        <span
          className="landing-particle w-1.5 h-1.5"
          style={{ top: '18%', left: '12%', animationDelay: '0s' }}
        />
        <span
          className="landing-particle w-2 h-2"
          style={{ top: '72%', left: '24%', animationDelay: '1.8s' }}
        />
        <span
          className="landing-particle w-1.5 h-1.5"
          style={{ top: '26%', left: '54%', animationDelay: '0.9s' }}
        />
        <span
          className="landing-particle w-2 h-2"
          style={{ top: '80%', left: '62%', animationDelay: '2.6s' }}
        />
        <span
          className="landing-particle w-1.5 h-1.5"
          style={{ top: '16%', right: '14%', animationDelay: '1.2s' }}
        />
      </div>
    );
  }

  if (variant === 'cara-kerja') {
    return (
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none z-0"
        aria-hidden="true"
      >
        {/* Flow Lines Emas Tipis Mengalir Kiri ke Kanan */}
        <div className="absolute inset-0 opacity-[0.22]">
          <svg
            className="w-full h-full landing-flow-line"
            viewBox="0 0 1440 480"
            fill="none"
            preserveAspectRatio="none"
          >
            <path
              d="M-120 120 C 260 60, 560 180, 960 110 C 1220 70, 1380 140, 1560 100"
              stroke="#D4A657"
              strokeWidth="1.4"
              strokeDasharray="8 8"
            />
            <path
              d="M-140 280 C 240 340, 620 210, 1020 290 C 1280 330, 1420 250, 1580 280"
              stroke="#D4A657"
              strokeWidth="1.2"
              strokeDasharray="6 10"
            />
          </svg>
        </div>

        {/* Titik-titik Kecil Bergerak Sepanjang Jalur (Desktop/Tablet) */}
        <div className="landing-heavy-mobile-hide absolute top-[24%] left-0 right-0 h-3">
          <div
            className="landing-flow-dot-track w-full h-full"
            style={{ animationDuration: '9s' }}
          >
            <span className="inline-block w-2 h-2 rounded-full bg-gold/60 shadow-[0_0_8px_rgba(212,166,87,0.6)]" />
          </div>
        </div>
        <div className="landing-heavy-mobile-hide absolute top-[62%] left-0 right-0 h-3">
          <div
            className="landing-flow-dot-track w-full h-full"
            style={{ animationDuration: '12s', animationDelay: '3s' }}
          >
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-gold/50" />
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'fitur') {
    return (
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none z-0"
        aria-hidden="true"
      >
        {/* Warm Gradient Mesh Bergeser Perlahan */}
        <div
          className="landing-glow-drift absolute -top-16 -left-24 w-[420px] h-[420px] rounded-full opacity-[0.18]"
          style={{
            background:
              'radial-gradient(circle, rgba(212, 166, 87, 0.25) 0%, rgba(244, 232, 210, 0.12) 45%, transparent 72%)',
          }}
        />
        <div
          className="landing-heavy-mobile-hide landing-glow-drift absolute -bottom-24 right-[-60px] w-[380px] h-[380px] rounded-full opacity-[0.15]"
          style={{
            animationDelay: '6s',
            background:
              'radial-gradient(circle, rgba(8, 31, 59, 0.08) 0%, rgba(212, 166, 87, 0.14) 50%, transparent 75%)',
          }}
        />

        {/* Lingkaran & Heksagon Outline Emas Tipis Melayang & Berputar Pelan */}
        <svg
          className="landing-geo-spin absolute top-8 right-[6%] w-40 h-40 opacity-[0.18]"
          viewBox="0 0 120 120"
          fill="none"
        >
          <polygon
            points="60,8 106,34 106,86 60,112 14,86 14,34"
            stroke="#D4A657"
            strokeWidth="1.2"
          />
          <circle cx="60" cy="60" r="34" stroke="#D4A657" strokeWidth="1" strokeDasharray="4 4" />
        </svg>

        <svg
          className="landing-heavy-mobile-hide landing-geo-float absolute bottom-10 left-[4%] w-32 h-32 opacity-[0.16]"
          viewBox="0 0 100 100"
          fill="none"
        >
          <circle cx="50" cy="50" r="42" stroke="#D4A657" strokeWidth="1.2" />
          <polygon
            points="50,18 78,34 78,66 50,82 22,66 22,34"
            stroke="#D4A657"
            strokeWidth="1"
          />
        </svg>
      </div>
    );
  }

  if (variant === 'faq') {
    return (
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none z-0"
        aria-hidden="true"
      >
        {/* Dot Pattern Halus Berdenyut Pelan */}
        <div
          className="landing-dot-pulse absolute inset-0 opacity-[0.14]"
          style={{
            backgroundImage: 'radial-gradient(rgba(8, 31, 59, 0.32) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />

        {/* 2-3 Blob Gradient Lembut Berpindah */}
        <div
          className="landing-glow-drift absolute top-10 left-[8%] w-72 h-72 rounded-full opacity-[0.16]"
          style={{
            background:
              'radial-gradient(circle, rgba(212, 166, 87, 0.28) 0%, transparent 70%)',
          }}
        />
        <div
          className="landing-heavy-mobile-hide landing-glow-drift absolute bottom-8 right-[10%] w-80 h-80 rounded-full opacity-[0.14]"
          style={{
            animationDelay: '4s',
            background:
              'radial-gradient(circle, rgba(244, 232, 210, 0.5) 0%, rgba(212, 166, 87, 0.16) 45%, transparent 72%)',
          }}
        />
      </div>
    );
  }

  if (variant === 'about-us') {
    const waveParallax = enableParallax ? Math.round((scrollProgress - 0.5) * 16) : 0;

    return (
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none z-0"
        aria-hidden="true"
      >
        {/* Partikel Minimal */}
        <span
          className="landing-particle w-1.5 h-1.5"
          style={{ top: '20%', left: '10%', animationDelay: '0.5s' }}
        />
        <span
          className="landing-particle w-2 h-2"
          style={{ top: '32%', right: '12%', animationDelay: '2.2s' }}
        />

        {/* Wave Emas Tipis di Bagian Bawah Bergerak Pelan + Subtle Parallax */}
        <div
          className="absolute bottom-0 left-0 right-0 h-28 opacity-[0.24]"
          style={
            enableParallax
              ? { transform: `translate3d(0, ${waveParallax}px, 0)` }
              : undefined
          }
        >
          <svg
            className="w-[108%] -ml-[4%] h-full landing-wave-drift"
            viewBox="0 0 1440 120"
            fill="none"
            preserveAspectRatio="none"
          >
            <path
              d="M0 64 C 320 20, 680 110, 1040 56 C 1240 24, 1360 72, 1440 52"
              stroke="#D4A657"
              strokeWidth="1.6"
            />
            <path
              d="M0 86 C 360 115, 760 30, 1140 82 C 1300 100, 1390 70, 1440 80"
              stroke="#D4A657"
              strokeWidth="1.1"
              strokeOpacity="0.65"
            />
          </svg>
        </div>
      </div>
    );
  }

  // variant === 'kebijakan-privasi'
  return (
    <div
      className="absolute inset-0 overflow-hidden pointer-events-none z-0"
      aria-hidden="true"
    >
      {/* Vertical Light Beams Bergerak Halus */}
      <div className="landing-heavy-mobile-hide absolute inset-y-0 left-[14%] w-px overflow-hidden">
        <div
          className="landing-beam-vertical w-full h-40"
          style={{
            background:
              'linear-gradient(to bottom, transparent, rgba(212, 166, 87, 0.55), transparent)',
          }}
        />
      </div>
      <div className="landing-heavy-mobile-hide absolute inset-y-0 right-[16%] w-px overflow-hidden">
        <div
          className="landing-beam-vertical w-full h-44"
          style={{
            animationDelay: '3.5s',
            background:
              'linear-gradient(to bottom, transparent, rgba(212, 166, 87, 0.45), transparent)',
          }}
        />
      </div>

      {/* Pola Perisai (Shield) Outline Emas Tipis dengan Subtle Glow */}
      <div className="absolute top-12 right-[4%] opacity-[0.14]">
        <div
          className="landing-glow-drift absolute inset-0 rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(212, 166, 87, 0.35) 0%, transparent 68%)',
          }}
        />
        <svg className="relative w-36 h-36" viewBox="0 0 120 120" fill="none">
          <path
            d="M60 12 L98 26 V56 C98 80 81 98 60 108 C39 98 22 80 22 56 V26 L60 12 Z"
            stroke="#D4A657"
            strokeWidth="1.4"
          />
          <rect x="47" y="54" width="26" height="20" rx="4" stroke="#D4A657" strokeWidth="1.3" />
          <path
            d="M52 54 V47 C52 42.5 55.6 39 60 39 C64.4 39 68 42.5 68 47 V54"
            stroke="#D4A657"
            strokeWidth="1.3"
          />
        </svg>
      </div>

      {/* Pola Kunci Outline Emas Tipis di Sisi Kiri Bawah */}
      <svg
        className="landing-heavy-mobile-hide absolute bottom-14 left-[4%] w-28 h-28 opacity-[0.11]"
        viewBox="0 0 100 100"
        fill="none"
      >
        <rect x="24" y="44" width="52" height="40" rx="8" stroke="#D4A657" strokeWidth="1.3" />
        <path
          d="M35 44 V33 C35 24.7 41.7 18 50 18 C58.3 18 65 24.7 65 33 V44"
          stroke="#D4A657"
          strokeWidth="1.3"
        />
      </svg>
    </div>
  );
};
