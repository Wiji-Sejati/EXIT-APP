import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, AlertCircle } from 'lucide-react';
import { saveUserProfile } from '@/services/userService';

export const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  const validateEmail = (val: string): boolean => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const trimmedEmail = email.trim();

    // Validasi sesuai spec: email format valid, password wajib minimal 8 karakter
    if (!validateEmail(trimmedEmail) || password.length < 8) {
      setErrorMessage('Email atau password belum sesuai. Periksa kembali.');
      return;
    }

    setIsLoading(true);

    // Mock autentikasi: simpan profil dan navigasikan ke overview
    setTimeout(() => {
      saveUserProfile({ email: trimmedEmail });
      setIsLoading(false);
      navigate('/app/overview');
    }, 450);
  };

  return (
    <div className="min-h-screen bg-ivory flex flex-col lg:flex-row">
      {/* Panel Kiri: Bidang Navy dengan Sweep Gold */}
      <div className="relative w-full lg:w-1/2 bg-navy overflow-hidden flex flex-col justify-between p-8 sm:p-12 lg:p-16 text-white min-h-[260px] lg:min-h-screen">
        {/* Ornamen Grafis: Sweep Gold SVG */}
        <div className="absolute inset-0 pointer-events-none opacity-80" aria-hidden="true">
          <svg
            className="w-full h-full object-cover"
            viewBox="0 0 600 800"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
          >
            {/* Sweep curves aksen gold tipis */}
            <path
              d="M-80 180 C 120 120, 260 480, 680 260"
              className="stroke-gold"
              strokeWidth="1.5"
              strokeOpacity="0.45"
            />
            <path
              d="M-40 230 C 180 160, 320 540, 720 320"
              className="stroke-gold"
              strokeWidth="2.5"
              strokeOpacity="0.75"
            />
            <path
              d="M0 280 C 220 200, 360 590, 760 370"
              className="stroke-gold"
              strokeWidth="1"
              strokeOpacity="0.35"
            />
            <circle
              cx="500"
              cy="240"
              r="170"
              className="stroke-gold"
              strokeWidth="0.75"
              strokeOpacity="0.2"
            />
            <circle
              cx="500"
              cy="240"
              r="240"
              className="stroke-gold"
              strokeWidth="0.5"
              strokeOpacity="0.12"
            />
          </svg>
        </div>

        {/* Brand Header di Panel Kiri */}
        <div className="relative z-10 space-y-4">
          <div className="bg-ivory rounded-md px-3.5 py-2 inline-flex items-center shadow-sm">
            <img
              src="/logo-full.png"
              alt="EXIT Logo"
              className="w-[124px] h-auto object-contain block"
            />
          </div>
          <p className="text-[11px] tracking-widest uppercase font-semibold text-gold">
            EARLY INVESTMENT TAKE OVER
          </p>
        </div>

        {/* Brand Tagline & Deskripsi di Panel Kiri */}
        <div className="relative z-10 my-auto py-8 lg:py-0 space-y-4 max-w-lg">
          <h2 className="text-3xl lg:text-4xl font-bold text-white leading-tight">
            Your Investment, <br />
            <span className="text-gold">Your Exit.</span>
          </h2>
          <p className="text-sm text-white/80 leading-relaxed font-normal">
            Platform terstruktur dan transparan untuk mengalihkan serta mengambil alih posisi investasi sebelum masa jatuh tempo.
          </p>
        </div>

        {/* Footer Panel Kiri */}
        <div className="relative z-10 text-[11px] text-white/50 hidden lg:block">
          EXIT © 2026. Hak Cipta Dilindungi.
        </div>
      </div>

      {/* Panel Kanan: Kartu Form Login di Ivory */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-10 lg:p-16">
        <div className="bg-surface rounded-lg p-6 sm:p-10 border border-border shadow-card max-w-[420px] w-full space-y-6">
          {/* Header Form */}
          <div className="space-y-1.5">
            <h1 className="text-xl sm:text-2xl font-bold text-navy">
              Masuk ke Akun EXIT
            </h1>
            <p className="text-xs text-ink-muted leading-relaxed">
              Kelola investasi dan take-over posisi Anda dengan aman dan mudah.
            </p>
          </div>

          {/* Pesan Error Validasi */}
          {errorMessage && (
            <div className="p-3 rounded-md bg-status-error-bg border border-status-error/20 flex items-start gap-2.5 text-xs text-status-error">
              <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5 text-status-error" />
              <p className="leading-tight">{errorMessage}</p>
            </div>
          )}

          {/* Form Login */}
          <form onSubmit={handleLogin} className="space-y-4">
            {/* Field Email */}
            <div>
              <label className="block text-xs font-semibold text-navy mb-1.5">
                Email
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-ink-muted">
                  <Mail className="w-4 h-4" />
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errorMessage) setErrorMessage(null);
                  }}
                  required
                  placeholder="nama@email.com"
                  className="w-full pl-9 pr-3 py-2 text-sm bg-surface border border-border rounded-md text-navy placeholder:text-ink-muted/50 focus:outline-none focus:border-navy focus:ring-1 focus:ring-navy transition-colors"
                />
              </div>
            </div>

            {/* Field Password */}
            <div>
              <label className="block text-xs font-semibold text-navy mb-1.5">
                Password
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-ink-muted">
                  <Lock className="w-4 h-4" />
                </span>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errorMessage) setErrorMessage(null);
                  }}
                  required
                  placeholder="Masukkan password"
                  className="w-full pl-9 pr-10 py-2 text-sm bg-surface border border-border rounded-md text-navy placeholder:text-ink-muted/50 focus:outline-none focus:border-navy focus:ring-1 focus:ring-navy transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-ink-muted hover:text-navy focus:outline-none"
                  aria-label={showPassword ? 'Sembunyikan password' : 'Tampilkan password'}
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Opsi: Ingat Saya & Lupa Password */}
            <div className="flex items-center justify-between text-xs pt-1">
              <label className="inline-flex items-center gap-2 cursor-pointer text-ink">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded border-border text-navy focus:ring-navy"
                />
                <span className="text-xs text-ink select-none">Ingat saya</span>
              </label>

              <Link
                to="#lupa-password"
                className="text-xs font-medium text-navy hover:text-gold transition-colors"
              >
                Lupa Password?
              </Link>
            </div>

            {/* Tombol Utama: Masuk */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full h-11 flex items-center justify-center rounded-md text-xs font-semibold bg-gold hover:bg-gold-hover text-navy shadow-sm transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Memproses...' : 'Masuk'}
              </button>
            </div>
          </form>

          {/* Footer Card */}
          <div className="pt-4 border-t border-border text-center text-xs text-ink-muted">
            Belum punya akun?{' '}
            <Link
              to="/register"
              className="font-semibold text-navy hover:text-gold transition-colors"
            >
              Daftar Sekarang
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
