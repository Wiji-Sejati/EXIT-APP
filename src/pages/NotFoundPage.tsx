import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, AlertTriangle } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-ivory flex flex-col items-center justify-center p-6 text-center">
      <div className="w-16 h-16 rounded-full bg-status-error-bg text-status-error flex items-center justify-center mb-4">
        <AlertTriangle className="w-8 h-8" />
      </div>
      <h1 className="text-3xl font-bold text-navy mb-2">404 - Halaman Tidak Ditemukan</h1>
      <p className="text-sm text-ink-muted max-w-md mb-6">
        Halaman yang Anda tuju tidak tersedia atau rute URL belum terdaftar dalam sistem EXIT.
      </p>
      <Link
        to="/"
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md text-xs font-semibold bg-navy text-white hover:bg-navy-light transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Kembali ke Beranda
      </Link>
    </div>
  );
};
