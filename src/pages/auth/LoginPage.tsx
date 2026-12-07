import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, AlertCircle, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { AuthLayout } from '@/components/auth/AuthLayout';
import { findRegisteredAccountByEmail } from '@/components/auth/authStorage';
import { saveUserProfile } from '@/services/userService';

const REMEMBER_EMAIL_KEY = 'exit_remember_email';

export const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Modal Lupa Kata Sandi
  const [forgotModalOpen, setForgotModalOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetSent, setResetSent] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    try {
      const remembered = localStorage.getItem(REMEMBER_EMAIL_KEY);
      if (remembered) {
        setEmail(remembered);
        setRememberMe(true);
      }
    } catch {
      // ignore
    }
  }, []);

  const validateEmail = (val: string): boolean => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const trimmedEmail = email.trim();

    if (!validateEmail(trimmedEmail) || password.length < 8) {
      setErrorMessage('Email harus valid dan kata sandi minimal 8 karakter.');
      return;
    }

    const registered = findRegisteredAccountByEmail(trimmedEmail);
    if (registered && registered.password !== password) {
      setErrorMessage('Email atau kata sandi belum sesuai. Periksa kembali.');
      return;
    }

    setIsLoading(true);

    try {
      if (rememberMe) {
        localStorage.setItem(REMEMBER_EMAIL_KEY, trimmedEmail);
      } else {
        localStorage.removeItem(REMEMBER_EMAIL_KEY);
      }
    } catch {
      // ignore
    }

    setTimeout(() => {
      if (registered) {
        saveUserProfile(registered.profile);
      } else {
        const lower = trimmedEmail.toLowerCase();
        const isDemoUser =
          lower === 'wiji.sejati@ui.ac.id' || lower === 'wiji.sejati@email.com';

        if (isDemoUser) {
          saveUserProfile({ email: trimmedEmail });
        } else {
          const fallbackName = trimmedEmail.split('@')[0] || 'Investor';
          saveUserProfile({
            id: `usr_${Date.now()}`,
            name: fallbackName,
            nickname: fallbackName,
            email: trimmedEmail,
            phone: '-',
            role: 'investor',
            roleLabel: 'Investor',
            verified: false,
          });
        }
      }

      setIsLoading(false);
      navigate('/app/overview');
    }, 350);
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateEmail(resetEmail)) return;
    setResetSent(true);
  };

  return (
    <AuthLayout
      heroTitle={
        <>
          Your Investment, <br />
          <span className="text-gold">Your Exit.</span>
        </>
      }
    >
      <div className="space-y-6">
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
          <div className="p-3 rounded-md bg-status-error-bg border border-status-error/25 flex items-start gap-2.5 text-xs text-status-error">
            <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5 text-status-error" />
            <p className="leading-tight">{errorMessage}</p>
          </div>
        )}

        {/* Form Login */}
        <form onSubmit={handleLogin} className="space-y-4">
          {/* Email */}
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
                className="auth-input-glow w-full pl-9 pr-3 py-2.5 text-sm bg-surface border border-border rounded-md text-navy placeholder:text-ink-muted/60 focus:outline-none transition-all"
              />
            </div>
          </div>

          {/* Kata Sandi */}
          <div>
            <label className="block text-xs font-semibold text-navy mb-1.5">
              Kata Sandi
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
                placeholder="Masukkan kata sandi"
                className="auth-input-glow w-full pl-9 pr-10 py-2.5 text-sm bg-surface border border-border rounded-md text-navy placeholder:text-ink-muted/60 focus:outline-none transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-ink-muted hover:text-navy focus:outline-none"
                aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Opsi: Ingat Saya & Lupa Kata Sandi */}
          <div className="flex items-center justify-between text-xs pt-1">
            <label className="inline-flex items-center gap-2 cursor-pointer text-ink">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded border-border text-navy focus:ring-gold accent-navy"
              />
              <span className="text-xs text-ink select-none">Ingat saya</span>
            </label>

            <button
              type="button"
              onClick={() => {
                setResetEmail(email);
                setResetSent(false);
                setForgotModalOpen(true);
              }}
              className="text-xs font-medium text-navy hover:text-gold-active transition-colors"
            >
              Lupa kata sandi?
            </button>
          </div>

          {/* Tombol Masuk */}
          <div className="pt-2">
            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full shadow-[0_6px_16px_rgba(201,162,77,0.28)] hover:-translate-y-0.5 transition-all"
              isLoading={isLoading}
            >
              {isLoading ? 'Memproses...' : 'Masuk'}
            </Button>
          </div>
        </form>

        {/* Link ke Daftar */}
        <div className="pt-4 border-t border-border text-center text-xs text-ink-muted">
          Belum punya akun?{' '}
          <Link
            to="/register"
            className="font-semibold text-navy hover:text-gold-active underline underline-offset-2 transition-colors"
          >
            Daftar
          </Link>
        </div>
      </div>

      {/* Modal Lupa Kata Sandi */}
      <Modal
        isOpen={forgotModalOpen}
        onClose={() => setForgotModalOpen(false)}
        title="Atur Ulang Kata Sandi"
        subtitle="Masukkan alamat email terdaftar untuk menerima tautan pemulihan."
        size="sm"
      >
        {resetSent ? (
          <div className="space-y-4 text-center py-2">
            <div className="w-11 h-11 rounded-full bg-status-success-bg text-status-success flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div className="space-y-1 text-xs">
              <p className="font-bold text-navy">Permintaan Terkirim</p>
              <p className="text-ink-muted leading-relaxed">
                Jika email <span className="font-semibold text-navy">{resetEmail}</span> terdaftar, instruksi pengaturan ulang kata sandi telah dikirimkan (simulasi demo).
              </p>
            </div>
            <Button
              variant="primary"
              size="sm"
              className="w-full"
              onClick={() => setForgotModalOpen(false)}
            >
              Kembali ke Login
            </Button>
          </div>
        ) : (
          <form onSubmit={handleForgotSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-navy mb-1.5">
                Email Terdaftar
              </label>
              <input
                type="email"
                required
                value={resetEmail}
                onChange={(e) => setResetEmail(e.target.value)}
                placeholder="nama@email.com"
                className="auth-input-glow w-full px-3 py-2 text-sm bg-surface border border-border rounded-md text-navy focus:outline-none"
              />
            </div>
            <div className="flex justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setForgotModalOpen(false)}
              >
                Batal
              </Button>
              <Button type="submit" variant="primary" size="sm">
                Kirim Tautan
              </Button>
            </div>
          </form>
        )}
      </Modal>
    </AuthLayout>
  );
};
