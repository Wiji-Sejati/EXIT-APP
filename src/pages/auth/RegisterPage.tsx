import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, Phone, Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Checkbox } from '@/components/ui/Checkbox';
import { saveUserProfile } from '@/services/userService';

export const RegisterPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const navigate = useNavigate();

  const validate = () => {
    const errs: { [key: string]: string } = {};
    if (!name.trim()) errs.name = 'Nama lengkap wajib diisi.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = 'Format email belum valid.';
    if (!phone.trim()) errs.phone = 'Nomor telepon wajib diisi.';
    if (password.length < 8) errs.password = 'Minimal 8 karakter, kombinasi huruf dan angka.';
    if (!agreed) errs.agreed = 'Anda harus menyetujui Syarat & Ketentuan.';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsLoading(true);
    setTimeout(() => {
      saveUserProfile({
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        verified: false,
      });
      setIsLoading(false);
      navigate('/onboarding');
    }, 450);
  };

  return (
    <div className="min-h-screen bg-ivory flex flex-col lg:flex-row">
      {/* Panel Kiri: Bidang Navy dengan Sweep Gold */}
      <div className="relative w-full lg:w-1/2 bg-navy overflow-hidden flex flex-col justify-between p-8 sm:p-12 lg:p-16 text-white min-h-[260px] lg:min-h-screen">
        {/* Sweep Gold SVG */}
        <div className="absolute inset-0 pointer-events-none opacity-80" aria-hidden="true">
          <svg
            className="w-full h-full object-cover"
            viewBox="0 0 600 800"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
          >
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
            <circle
              cx="500"
              cy="240"
              r="170"
              className="stroke-gold"
              strokeWidth="0.75"
              strokeOpacity="0.2"
            />
          </svg>
        </div>

        {/* Brand Header */}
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

        {/* Brand Tagline & Deskripsi */}
        <div className="relative z-10 my-auto py-8 lg:py-0 space-y-4 max-w-lg">
          <h2 className="text-3xl lg:text-4xl font-bold text-white leading-tight">
            Mulai Perjalanan <br />
            <span className="text-gold">Investasi Anda.</span>
          </h2>
          <p className="text-sm text-white/80 leading-relaxed font-normal">
            Daftarkan diri Anda untuk mengakses pasar pengalihan instrumen investasi terverifikasi dengan perlindungan hukum dan kemitraan notariil resmi.
          </p>
        </div>

        {/* Footer Panel Kiri */}
        <div className="relative z-10 text-[11px] text-white/50 hidden lg:block">
          EXIT © 2026. Hak Cipta Dilindungi.
        </div>
      </div>

      {/* Panel Kanan: Kartu Form Register */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-10 lg:p-16">
        <div className="bg-surface rounded-lg p-6 sm:p-10 border border-border shadow-card max-w-[440px] w-full space-y-6">
          {/* Header Form */}
          <div className="space-y-1.5">
            <h1 className="text-xl sm:text-2xl font-bold text-navy">
              Buat Akun EXIT
            </h1>
            <p className="text-xs text-ink-muted leading-relaxed">
              Mulai perjalanan investasi Anda di EXIT.
            </p>
          </div>

          <form onSubmit={handleRegister} className="space-y-4">
            <Input
              label="Nama Lengkap"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
              }}
              placeholder="Wiji Sejati Sukmoyadi"
              iconLeft={User}
              error={errors.name}
              required
            />

            <Input
              label="Email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
              }}
              placeholder="wiji.sejati@email.com"
              iconLeft={Mail}
              error={errors.email}
              required
            />

            <Input
              label="Nomor Telepon"
              type="tel"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                if (errors.phone) setErrors((prev) => ({ ...prev, phone: '' }));
              }}
              placeholder="+62 812-3456-7890"
              helperText="Contoh: 812-3456-7890"
              iconLeft={Phone}
              error={errors.phone}
              required
            />

            <Input
              label="Password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (errors.password) setErrors((prev) => ({ ...prev, password: '' }));
              }}
              placeholder="Masukkan password"
              helperText="Minimal 8 karakter, kombinasi huruf dan angka"
              iconLeft={Lock}
              iconRight={showPassword ? EyeOff : Eye}
              onRightIconClick={() => setShowPassword(!showPassword)}
              error={errors.password}
              required
            />

            <div className="pt-1">
              <Checkbox
                checked={agreed}
                onChange={(e) => {
                  setAgreed(e.target.checked);
                  if (errors.agreed) setErrors((prev) => ({ ...prev, agreed: '' }));
                }}
                label={
                  <span>
                    Saya setuju dengan{' '}
                    <a href="#terms" className="text-navy font-semibold underline hover:text-gold">
                      Syarat & Ketentuan
                    </a>{' '}
                    dan{' '}
                    <a href="#privacy" className="text-navy font-semibold underline hover:text-gold">
                      Kebijakan Privasi
                    </a>{' '}
                    EXIT.
                  </span>
                }
                error={errors.agreed}
              />
            </div>

            <div className="pt-2">
              <Button
                type="submit"
                variant="primary"
                size="md"
                className="w-full"
                disabled={!agreed}
                isLoading={isLoading}
              >
                Daftar
              </Button>
            </div>
          </form>

          {/* Footer Card */}
          <div className="pt-4 border-t border-border text-center text-xs text-ink-muted">
            Sudah punya akun?{' '}
            <Link
              to="/login"
              className="font-semibold text-navy hover:text-gold transition-colors"
            >
              Masuk
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
