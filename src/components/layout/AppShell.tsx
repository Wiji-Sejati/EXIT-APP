import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';
import { getUserProfile } from '@/services/userService';

interface RouteMetadata {
  title: string;
  subtitle: string;
}

export const AppShell: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const user = getUserProfile();

  const routeMetadataMap: Record<string, RouteMetadata> = {
    '/app/overview': {
      title: 'Overview',
      subtitle: `Selamat datang kembali, ${user.nickname}! Kelola investasi, pantau performa, dan temukan peluang take-over terbaik di EXIT.`,
    },
    '/app/marketplace': {
      title: 'Marketplace',
      subtitle: 'Temukan dan ambil alih posisi investasi terbaik.',
    },
    '/app/portfolio': {
      title: 'Portfolio',
      subtitle: 'Pantau seluruh investasi Anda di EXIT.',
    },
    '/app/offers': {
      title: 'My Offers',
      subtitle: 'Kelola penawaran yang Anda buat maupun penawaran yang Anda ikuti.',
    },
    '/app/requests': {
      title: 'My Requests',
      subtitle: 'Kelola permintaan take-over yang Anda ajukan.',
    },
    '/app/negotiations': {
      title: 'Negotiations',
      subtitle: 'Lakukan negosiasi harga dan ketentuan take-over secara aman.',
    },
    '/app/activity': {
      title: 'Activity History',
      subtitle: 'Lihat seluruh riwayat aktivitas dan transaksi Anda.',
    },
    '/app/partners': {
      title: 'Our Partners',
      subtitle: 'Mitra platform investasi yang terintegrasi dengan EXIT.',
    },
    '/app/help': {
      title: 'Help & Support',
      subtitle: 'Temukan jawaban, panduan, dan bantuan terkait penggunaan EXIT.',
    },
    '/app/profile': {
      title: 'Profile & Settings',
      subtitle: 'Kelola informasi akun, preferensi, dan keamanan Anda di EXIT.',
    },
  };

  const currentMeta = routeMetadataMap[location.pathname] || {
    title: 'Dashboard',
    subtitle: 'Platform Pengalihan Posisi Investasi',
  };

  return (
    <div className="min-h-screen bg-ivory text-ink flex">
      {/* Sidebar Desktop & Mobile Drawer */}
      <Sidebar
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />

      {/* Backdrop Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 bg-navy/40 backdrop-blur-xs z-30 lg:hidden"
        />
      )}

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-sidebar flex flex-col min-h-screen w-full">
        <Topbar
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          title={currentMeta.title}
          subtitle={currentMeta.subtitle}
        />

        <main className="flex-1 p-4 md:p-6 lg:p-8">
          <div className="max-w-content mx-auto w-full">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};
