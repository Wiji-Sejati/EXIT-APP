import React from 'react';
import { Link } from 'react-router-dom';
import { DepthCard } from '@/components/ui/DepthCard';

export interface AuthLayoutProps {
  children: React.ReactNode;
  heroTitle?: React.ReactNode;
  heroDescription?: string;
  cardMaxWidthClass?: string;
}

export const AuthLayout: React.FC<AuthLayoutProps> = ({
  children,
  heroTitle,
  heroDescription = 'Platform terstruktur dan transparan untuk mengalihkan serta mengambil alih posisi investasi sebelum masa jatuh tempo.',
  cardMaxWidthClass = 'max-w-[460px]',
}) => {
  return (
    <div className="dashboard-theme min-h-screen bg-ivory flex flex-col lg:flex-row overflow-x-hidden">
      {/* Panel Kiri: Navy dengan Glow Emas, Grid Perspektif, Bentuk Emas 3D CSS, & Kartu Glass */}
      <div className="relative w-full lg:w-[46%] xl:w-1/2 bg-navy overflow-hidden flex flex-col justify-between p-6 sm:p-10 lg:p-14 text-white lg:min-h-screen">
        {/* Glow Emas Berpindah Pelan */}
        <div
          aria-hidden="true"
          className="auth-glow-drift absolute -top-20 -right-16 w-80 h-80 rounded-full pointer-events-none"
          style={{
            background:
              'radial-gradient(circle, rgba(201, 162, 77, 0.30) 0%, rgba(201, 162, 77, 0.06) 50%, transparent 74%)',
          }}
        />
        <div
          aria-hidden="true"
          className="auth-glow-drift hidden md:block absolute -bottom-24 -left-16 w-72 h-72 rounded-full pointer-events-none"
          style={{
            animationDelay: '4s',
            background:
              'radial-gradient(circle, rgba(243, 230, 208, 0.16) 0%, transparent 70%)',
          }}
        />

        {/* Grid Perspektif Bergeser */}
        <div
          aria-hidden="true"
          className="hidden md:block absolute inset-x-0 bottom-0 h-[48%] pointer-events-none opacity-[0.16]"
          style={{ perspective: '420px' }}
        >
          <div
            className="auth-grid-drift w-full h-[180%] -mt-12"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(201, 162, 77, 0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(201, 162, 77, 0.45) 1px, transparent 1px)',
              backgroundSize: '42px 42px',
              maskImage: 'linear-gradient(to top, rgba(0,0,0,0.9) 15%, transparent 90%)',
              WebkitMaskImage:
                'linear-gradient(to top, rgba(0,0,0,0.9) 15%, transparent 90%)',
            }}
          />
        </div>

        {/* Sweep Gold Curves + Bentuk Koin Emas 3D CSS Melayang */}
        <div className="hidden md:block absolute right-8 top-1/2 -translate-y-1/2 pointer-events-none z-0 opacity-85" aria-hidden="true">
          <div className="auth-coin-3d relative w-32 h-32 flex items-center justify-center">
            {/* Orbit Ring */}
            <div className="absolute inset-0 rounded-full border border-gold/35 rotate-12 scale-125" />
            <div className="absolute inset-2 rounded-full border border-dashed border-gold/25 -rotate-12 scale-110" />
            {/* Koin Metalik Emas 3D CSS */}
            <div
              className="w-20 h-20 rounded-full border-2 border-beige/70 flex items-center justify-center shadow-[0_12px_30px_rgba(201,162,77,0.32)]"
              style={{
                background:
                  'linear-gradient(135deg, #F3E6D0 0%, #C9A24D 48%, #A8802F 100%)',
              }}
            >
              <div className="w-14 h-14 rounded-full border border-navy/25 flex items-center justify-center">
                <span className="text-navy font-bold text-xs tracking-widest">EXIT</span>
              </div>
            </div>
          </div>
        </div>

        {/* Header Logo */}
        <div className="relative z-10 flex items-center justify-between lg:block space-y-0 lg:space-y-3">
          <Link
            to="/"
            className="bg-ivory rounded-md px-3.5 py-2 inline-flex items-center shadow-sm hover:opacity-95 transition-opacity"
          >
            <img
              src="/logo-full.png"
              alt="EXIT Logo"
              className="w-[120px] sm:w-[124px] h-auto object-contain block"
            />
          </Link>
          <p className="text-[10px] sm:text-[11px] tracking-widest uppercase font-semibold text-gold">
            EARLY INVESTMENT TAKE OVER
          </p>
        </div>

        {/* Kartu Glass Tagline "Your Investment, Your Exit" */}
        <div className="relative z-10 my-6 lg:my-auto max-w-md space-y-5">
          {heroTitle && (
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight">
              {heroTitle}
            </h2>
          )}

          <div className="rounded-lg border border-white/20 bg-white/[0.07] backdrop-blur-[6px] p-4 sm:p-5 space-y-2 shadow-[0_10px_28px_rgba(5,16,32,0.35)]">
            <p className="text-xs font-bold uppercase tracking-widest text-gold">
              Your Investment, Your Exit.
            </p>
            <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
              {heroDescription}
            </p>
          </div>
        </div>

        {/* Footer Panel Kiri */}
        <div className="relative z-10 text-[11px] text-white/55 hidden lg:block">
          EXIT © 2026. Hak Cipta Dilindungi.
        </div>
      </div>

      {/* Panel Kanan: Kartu Form dengan Tilt Halus (maks 5 deg) & Border Emas Tipis */}
      <div className="w-full lg:w-[54%] xl:w-1/2 flex items-center justify-center p-4 sm:p-8 lg:p-12">
        <div className={`w-full ${cardMaxWidthClass} dash-enter`}>
          <DepthCard
            maxTilt={5}
            surfaceClassName="bg-surface border border-gold/35"
            className="w-full"
          >
            <div className="p-6 sm:p-8 md:p-9">{children}</div>
          </DepthCard>
        </div>
      </div>
    </div>
  );
};
