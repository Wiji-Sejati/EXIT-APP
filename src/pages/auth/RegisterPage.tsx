import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Mail,
  Lock,
  User,
  Phone,
  Eye,
  EyeOff,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Upload,
  RefreshCw,
  ShieldCheck,
  KeyRound,
  FileCheck,
  AlertCircle,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Stepper } from '@/components/ui/Stepper';
import { Select } from '@/components/ui/Select';
import { AuthLayout } from '@/components/auth/AuthLayout';
import {
  LegalTab,
  TermsPrivacyModal,
} from '@/components/auth/TermsPrivacyModal';
import { FaceVerificationCapture } from '@/components/auth/FaceVerificationCapture';
import { maskNik, registerAccount } from '@/components/auth/authStorage';

const MAX_KTP_BYTES = 5 * 1024 * 1024;
const DEMO_OTP_CODE = '482915';

export const RegisterPage: React.FC = () => {
  const navigate = useNavigate();

  // Stepper 1-3 + layar sukses ('success')
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Tahap 1: Data Akun & Persetujuan
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [hasReadLegal, setHasReadLegal] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [legalModalOpen, setLegalModalOpen] = useState(false);
  const [legalModalTab, setLegalModalTab] = useState<LegalTab>('terms');

  // Tahap 2: OTP 6 Digit
  const [otpMethod, setOtpMethod] = useState<'email' | 'phone'>('email');
  const [otpDigits, setOtpDigits] = useState<string[]>(['', '', '', '', '', '']);
  const [resendTimer, setResendTimer] = useState(30);
  const otpRefs = useRef<Array<HTMLInputElement | null>>([]);

  // Tahap 3: KYC & Identitas (foto hanya pratinjau di sesi!)
  const [nik, setNik] = useState('');
  const [ktpPreviewUrl, setKtpPreviewUrl] = useState<string | null>(null);
  const [ktpFileName, setKtpFileName] = useState<string | null>(null);
  const ktpInputRef = useRef<HTMLInputElement | null>(null);

  const [facePreviewUrl, setFacePreviewUrl] = useState<string | null>(null);
  const [faceVerified, setFaceVerified] = useState(false);

  const [birthPlace, setBirthPlace] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [occupation, setOccupation] = useState('Karyawan Swasta');

  // Timer OTP 30 detik ketika berada di Tahap 2
  useEffect(() => {
    if (step !== 2 || resendTimer <= 0) return;
    const timer = setInterval(() => {
      setResendTimer((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [step, resendTimer]);

  // Bersihkan objectURL pratinjau sesi saat unmount
  useEffect(() => {
    return () => {
      if (ktpPreviewUrl && ktpPreviewUrl.startsWith('blob:')) {
        URL.revokeObjectURL(ktpPreviewUrl);
      }
      if (facePreviewUrl && facePreviewUrl.startsWith('blob:')) {
        URL.revokeObjectURL(facePreviewUrl);
      }
    };
  }, [ktpPreviewUrl, facePreviewUrl]);

  const stepperItems = [
    { id: 1, title: 'Data Akun', icon: User },
    { id: 2, title: 'Verifikasi OTP', icon: KeyRound },
    { id: 3, title: 'Identitas & KYC', icon: FileCheck },
  ];

  const clearError = (key: string) => {
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  // Validasi Tahap 1
  const validateStep1 = (): boolean => {
    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = 'Nama lengkap wajib diisi.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errs.email = 'Format email belum valid.';
    }
    if (!phone.trim() || phone.replace(/\D/g, '').length < 9) {
      errs.phone = 'Nomor telepon minimal 9 digit.';
    }
    if (password.length < 8) {
      errs.password = 'Kata sandi minimal 8 karakter.';
    }
    if (confirmPassword !== password) {
      errs.confirmPassword = 'Konfirmasi kata sandi tidak cocok.';
    }
    if (!agreed) {
      errs.agreed =
        'Baca Syarat & Ketentuan serta Kebijakan Privasi lalu centang persetujuan.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  // Validasi Tahap 2
  const validateStep2 = (): boolean => {
    const code = otpDigits.join('');
    if (code.length !== 6 || !/^\d{6}$/.test(code)) {
      setErrors({ otp: 'Masukkan lengkap 6 digit kode OTP.' });
      return false;
    }
    setErrors({});
    return true;
  };

  // Validasi Tahap 3
  const validateStep3 = (): boolean => {
    const errs: Record<string, string> = {};
    if (!/^\d{16}$/.test(nik)) {
      errs.nik = 'NIK wajib terdiri dari tepat 16 digit angka.';
    }
    if (!ktpPreviewUrl) {
      errs.ktp = 'Foto KTP wajib diunggah untuk pratinjau verifikasi.';
    }
    if (!faceVerified || !facePreviewUrl) {
      errs.face = 'Verifikasi wajah harus diselesaikan terlebih dahulu.';
    }
    if (!birthPlace.trim()) {
      errs.birthPlace = 'Tempat lahir wajib diisi.';
    }
    if (!birthDate) {
      errs.birthDate = 'Tanggal lahir wajib diisi.';
    }
    if (!occupation) {
      errs.occupation = 'Pekerjaan wajib dipilih.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = () => {
    if (step === 1 && validateStep1()) {
      setStep(2);
      setResendTimer(30);
    } else if (step === 2 && validateStep2()) {
      setStep(3);
    }
  };

  const handleFinishRegistration = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep3()) return;

    const trimmedName = name.trim();
    const firstName = trimmedName.split(/\s+/)[0] || trimmedName;

    // Simpan profil & kredensial registrasi ke localStorage via userService (TANPA foto KTP/wajah)
    registerAccount({
      email: email.trim(),
      password,
      profile: {
        id: `usr_${Date.now()}`,
        name: trimmedName,
        nickname: firstName,
        email: email.trim(),
        phone: phone.trim(),
        role: 'investor',
        roleLabel: 'Investor Terverifikasi',
        verified: true,
        verificationStatus: {
          identity: `Terverifikasi (${maskNik(nik)})`,
          bankAccount: 'Menunggu Pengaturan',
          investorStatus: 'Terverifikasi',
        },
        riskProfile: {
          type: 'Moderate (Menengah)',
          description: `Profil awal terdaftar (${occupation}).`,
        },
        address: `${birthPlace.trim()}, Indonesia`,
      },
    });

    setIsSuccess(true);
  };

  // Handler OTP boxes
  const handleOtpChange = (index: number, value: string) => {
    const digit = value.replace(/\D/g, '').slice(-1);
    const next = [...otpDigits];
    next[index] = digit;
    setOtpDigits(next);
    clearError('otp');

    if (digit && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === 'Backspace' && !otpDigits[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const handleOtpPaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData
      .getData('text')
      .replace(/\D/g, '')
      .slice(0, 6);
    if (!pasted) return;
    const next = ['', '', '', '', '', ''];
    for (let i = 0; i < pasted.length; i++) {
      next[i] = pasted[i];
    }
    setOtpDigits(next);
    clearError('otp');
    const focusIdx = Math.min(5, pasted.length - 1);
    otpRefs.current[focusIdx]?.focus();
  };

  // Handler Upload KTP (hanya pratinjau sesi, maks 5 MB)
  const handleKtpFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    clearError('ktp');
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setErrors((prev) => ({
        ...prev,
        ktp: 'Format file KTP harus berupa gambar (JPG/PNG/WebP).',
      }));
      return;
    }
    if (file.size > MAX_KTP_BYTES) {
      setErrors((prev) => ({
        ...prev,
        ktp: 'Ukuran foto KTP maksimal 5 MB.',
      }));
      return;
    }

    if (ktpPreviewUrl && ktpPreviewUrl.startsWith('blob:')) {
      URL.revokeObjectURL(ktpPreviewUrl);
    }

    const url = URL.createObjectURL(file);
    setKtpPreviewUrl(url);
    setKtpFileName(file.name);
  };

  const openLegalModal = (tab: LegalTab) => {
    setLegalModalTab(tab);
    setLegalModalOpen(true);
  };

  return (
    <AuthLayout
      cardMaxWidthClass="max-w-[540px]"
      heroTitle={
        <>
          Mulai Perjalanan <br />
          <span className="text-gold">Investasi Anda.</span>
        </>
      }
      heroDescription="Daftarkan akun investor Anda melalui 3 langkah verifikasi terstruktur untuk mengakses pasar pengalihan posisi investasi di EXIT."
    >
      {isSuccess ? (
        <div className="auth-step-enter text-center py-4 space-y-5">
          <div className="w-16 h-16 rounded-full bg-status-success-bg text-status-success flex items-center justify-center mx-auto shadow-sm">
            <CheckCircle2 className="w-9 h-9" />
          </div>

          <div className="space-y-1.5">
            <h1 className="text-xl sm:text-2xl font-bold text-navy">
              Pendaftaran Berhasil!
            </h1>
            <p className="text-xs sm:text-sm text-ink-muted max-w-sm mx-auto leading-relaxed">
              Akun investor Anda telah terdaftar dan terverifikasi. Selamat datang di ekosistem EXIT.
            </p>
          </div>

          <div className="p-4 rounded-lg bg-ivory border border-border text-xs text-left space-y-2">
            <div className="flex justify-between gap-2">
              <span className="text-ink-muted">Nama Lengkap:</span>
              <span className="font-bold text-navy text-right">{name}</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-ink-muted">Email:</span>
              <span className="font-semibold text-navy text-right">{email}</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-ink-muted">Pekerjaan:</span>
              <span className="font-semibold text-navy text-right">{occupation}</span>
            </div>
            <div className="flex justify-between gap-2 pt-1 border-t border-border/60">
              <span className="text-ink-muted">Status Verifikasi:</span>
              <span className="inline-flex items-center gap-1 font-bold text-status-success">
                <ShieldCheck className="w-3.5 h-3.5" />
                Terverifikasi
              </span>
            </div>
          </div>

          <Button
            type="button"
            variant="primary"
            size="lg"
            iconRight={ArrowRight}
            className="w-full"
            onClick={() => navigate('/app/overview')}
          >
            Masuk ke Dashboard
          </Button>
        </div>
      ) : (
        <div className="space-y-5">
          {/* Header & Stepper 3 Tahap */}
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div className="space-y-1">
                <h1 className="text-xl sm:text-2xl font-bold text-navy">
                  Buat Akun EXIT
                </h1>
                <p className="text-xs text-ink-muted">
                  Tahap {step} dari 3 — {stepperItems[step - 1].title}
                </p>
              </div>
              <span className="px-2.5 py-1 rounded-md bg-beige text-gold-active text-[11px] font-bold">
                {step}/3
              </span>
            </div>

            <Stepper steps={stepperItems} currentStep={step} />
          </div>

          {/* TAHAP 1: Data Akun & Syarat Ketentuan */}
          {step === 1 && (
            <div key="step-1" className="auth-step-enter space-y-4">
              <div>
                <label className="block text-xs font-semibold text-navy mb-1.5">
                  Nama Lengkap <span className="text-status-error">*</span>
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-ink-muted">
                    <User className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      clearError('name');
                    }}
                    placeholder="Masukkan nama lengkap sesuai KTP"
                    className="auth-input-glow w-full pl-9 pr-3 py-2 text-sm bg-surface border border-border rounded-md text-navy placeholder:text-ink-muted/60 focus:outline-none"
                  />
                </div>
                {errors.name && (
                  <p className="text-[11px] text-status-error mt-1">{errors.name}</p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-navy mb-1.5">
                    Email <span className="text-status-error">*</span>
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
                        clearError('email');
                      }}
                      placeholder="nama@email.com"
                      className="auth-input-glow w-full pl-9 pr-3 py-2 text-sm bg-surface border border-border rounded-md text-navy placeholder:text-ink-muted/60 focus:outline-none"
                    />
                  </div>
                  {errors.email && (
                    <p className="text-[11px] text-status-error mt-1">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-navy mb-1.5">
                    No. Telepon <span className="text-status-error">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-ink-muted">
                      <Phone className="w-4 h-4" />
                    </span>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        clearError('phone');
                      }}
                      placeholder="081234567890"
                      className="auth-input-glow w-full pl-9 pr-3 py-2 text-sm bg-surface border border-border rounded-md text-navy placeholder:text-ink-muted/60 focus:outline-none"
                    />
                  </div>
                  {errors.phone && (
                    <p className="text-[11px] text-status-error mt-1">{errors.phone}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-navy mb-1.5">
                    Kata Sandi <span className="text-status-error">*</span>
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
                        clearError('password');
                      }}
                      placeholder="Min. 8 karakter"
                      className="auth-input-glow w-full pl-9 pr-9 py-2 text-sm bg-surface border border-border rounded-md text-navy placeholder:text-ink-muted/60 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-2.5 flex items-center text-ink-muted hover:text-navy"
                      aria-label="Toggle kata sandi"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                  {errors.password && (
                    <p className="text-[11px] text-status-error mt-1">
                      {errors.password}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-navy mb-1.5">
                    Konfirmasi Kata Sandi <span className="text-status-error">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-ink-muted">
                      <Lock className="w-4 h-4" />
                    </span>
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      value={confirmPassword}
                      onChange={(e) => {
                        setConfirmPassword(e.target.value);
                        clearError('confirmPassword');
                      }}
                      placeholder="Ulangi kata sandi"
                      className="auth-input-glow w-full pl-9 pr-9 py-2 text-sm bg-surface border border-border rounded-md text-navy placeholder:text-ink-muted/60 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                      className="absolute inset-y-0 right-0 pr-2.5 flex items-center text-ink-muted hover:text-navy"
                      aria-label="Toggle konfirmasi kata sandi"
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                  {errors.confirmPassword && (
                    <p className="text-[11px] text-status-error mt-1">
                      {errors.confirmPassword}
                    </p>
                  )}
                </div>
              </div>

              {/* Checkbox Syarat & Ketentuan + Kebijakan Privasi (aktif setelah dibaca) */}
              <div className="p-3.5 rounded-md bg-ivory/75 border border-border space-y-2">
                <div className="flex items-start gap-2.5">
                  <input
                    id="register-agreed"
                    type="checkbox"
                    disabled={!hasReadLegal}
                    checked={agreed}
                    onChange={(e) => {
                      setAgreed(e.target.checked);
                      clearError('agreed');
                    }}
                    className="mt-0.5 w-4 h-4 rounded border-border accent-navy disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                  />
                  <label
                    htmlFor="register-agreed"
                    className="text-xs text-ink leading-relaxed select-none"
                  >
                    Saya menyetujui{' '}
                    <button
                      type="button"
                      onClick={() => openLegalModal('terms')}
                      className="font-semibold text-navy underline hover:text-gold-active"
                    >
                      Syarat dan Ketentuan
                    </button>{' '}
                    serta{' '}
                    <button
                      type="button"
                      onClick={() => openLegalModal('privacy')}
                      className="font-semibold text-navy underline hover:text-gold-active"
                    >
                      Kebijakan Privasi
                    </button>{' '}
                    EXIT.
                  </label>
                </div>

                {!hasReadLegal && (
                  <p className="text-[11px] text-ink-muted pl-6">
                    Klik tautan Syarat dan Ketentuan atau Kebijakan Privasi di atas dan gulir hingga akhir untuk mengaktifkan persetujuan.
                  </p>
                )}

                {errors.agreed && (
                  <p className="text-[11px] text-status-error pl-6">
                    {errors.agreed}
                  </p>
                )}
              </div>

              <Button
                type="button"
                variant="primary"
                size="lg"
                iconRight={ArrowRight}
                className="w-full"
                onClick={handleNext}
              >
                Lanjutkan
              </Button>
            </div>
          )}

          {/* TAHAP 2: OTP 6 Digit via Email atau HP */}
          {step === 2 && (
            <div key="step-2" className="auth-step-enter space-y-5">
              {/* Pilih Metode */}
              <div className="space-y-2">
                <label className="block text-xs font-semibold text-navy">
                  Pilih Metode Pengiriman OTP
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setOtpMethod('email')}
                    className={`p-3 rounded-md border text-left transition-all flex items-center gap-2.5 ${otpMethod === 'email'
                        ? 'bg-beige border-gold text-navy shadow-xs'
                        : 'bg-surface border-border text-ink-muted hover:text-navy'
                      }`}
                  >
                    <Mail className="w-4 h-4 flex-shrink-0" />
                    <div className="min-w-0">
                      <span className="block text-xs font-bold">Email</span>
                      <span className="block text-[10px] truncate">{email}</span>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setOtpMethod('phone')}
                    className={`p-3 rounded-md border text-left transition-all flex items-center gap-2.5 ${otpMethod === 'phone'
                        ? 'bg-beige border-gold text-navy shadow-xs'
                        : 'bg-surface border-border text-ink-muted hover:text-navy'
                      }`}
                  >
                    <Phone className="w-4 h-4 flex-shrink-0" />
                    <div className="min-w-0">
                      <span className="block text-xs font-bold">No. HP / SMS</span>
                      <span className="block text-[10px] truncate">{phone}</span>
                    </div>
                  </button>
                </div>
              </div>

              {/* Banner Mode Demo */}
              <div className="p-3 rounded-md bg-beige/70 border border-gold/40 flex items-center justify-between gap-2 text-xs">
                <span className="text-navy">
                  Mode Demo: kode 6 digit apa saja diterima (contoh:{' '}
                  <strong className="font-bold tracking-wider">{DEMO_OTP_CODE}</strong>)
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setOtpDigits(DEMO_OTP_CODE.split(''));
                    clearError('otp');
                  }}
                  className="text-[11px] font-bold text-gold-active underline whitespace-nowrap"
                >
                  Isi Otomatis
                </button>
              </div>

              {/* 6 Kotak Input OTP */}
              <div className="space-y-2">
                <label className="block text-xs font-semibold text-navy text-center">
                  Masukkan 6 Digit Kode Verifikasi
                </label>
                <div className="flex items-center justify-center gap-2 sm:gap-3">
                  {otpDigits.map((digit, idx) => (
                    <input
                      key={idx}
                      ref={(el) => {
                        otpRefs.current[idx] = el;
                      }}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(idx, e.target.value)}
                      onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                      onPaste={handleOtpPaste}
                      aria-label={`Digit OTP ke-${idx + 1}`}
                      className="auth-input-glow w-10 h-12 sm:w-12 sm:h-14 text-center text-lg font-bold text-navy bg-surface border border-border rounded-md focus:outline-none transition-all"
                    />
                  ))}
                </div>
                {errors.otp && (
                  <p className="text-xs text-status-error text-center">
                    {errors.otp}
                  </p>
                )}
              </div>

              {/* Timer Kirim Ulang 30 Detik */}
              <div className="text-center text-xs text-ink-muted">
                {resendTimer > 0 ? (
                  <span>
                    Kirim ulang kode tersedia dalam{' '}
                    <strong className="text-navy">{resendTimer} detik</strong>
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => setResendTimer(30)}
                    className="inline-flex items-center gap-1.5 font-semibold text-navy hover:text-gold-active underline"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Kirim Ulang Kode OTP
                  </button>
                )}
              </div>

              <div className="flex items-center justify-between gap-3 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  size="md"
                  iconLeft={ArrowLeft}
                  onClick={() => {
                    setErrors({});
                    setStep(1);
                  }}
                >
                  Kembali
                </Button>
                <Button
                  type="button"
                  variant="primary"
                  size="md"
                  iconRight={ArrowRight}
                  className="flex-1"
                  onClick={handleNext}
                >
                  Lanjutkan
                </Button>
              </div>
            </div>
          )}

          {/* TAHAP 3: Identitas (NIK, KTP, Verifikasi Wajah, Lahir, Pekerjaan) */}
          {step === 3 && (
            <form
              key="step-3"
              onSubmit={handleFinishRegistration}
              className="auth-step-enter space-y-4"
            >
              {/* NIK 16 Digit */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-semibold text-navy">
                    NIK (16 Digit Angka) <span className="text-status-error">*</span>
                  </label>
                  <span className="text-[11px] font-medium text-ink-muted">
                    {nik.length}/16 digit
                  </span>
                </div>
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={16}
                  value={nik}
                  onChange={(e) => {
                    setNik(e.target.value.replace(/\D/g, '').slice(0, 16));
                    clearError('nik');
                  }}
                  placeholder="Masukkan 16 digit NIK sesuai KTP"
                  className="auth-input-glow w-full px-3 py-2 text-sm bg-surface border border-border rounded-md text-navy placeholder:text-ink-muted/60 focus:outline-none"
                />
                {errors.nik && (
                  <p className="text-[11px] text-status-error mt-1">{errors.nik}</p>
                )}
              </div>

              {/* Upload Foto KTP (Pratinjau Sesi) */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-navy">
                  Foto KTP (Maks. 5 MB) <span className="text-status-error">*</span>
                </label>

                {ktpPreviewUrl ? (
                  <div className="p-3 rounded-lg border border-status-success/40 bg-ivory/70 flex items-center gap-3.5">
                    <img
                      src={ktpPreviewUrl}
                      alt="Pratinjau KTP"
                      className="w-24 h-16 object-cover rounded border border-border flex-shrink-0 bg-surface"
                    />
                    <div className="flex-1 min-w-0 space-y-1">
                      <p className="text-xs font-bold text-status-success flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0" />
                        <span>Pratinjau KTP Siap</span>
                      </p>
                      <p className="text-[11px] text-ink-muted truncate">
                        {ktpFileName}
                      </p>
                      <button
                        type="button"
                        onClick={() => ktpInputRef.current?.click()}
                        className="text-[11px] font-semibold text-navy underline hover:text-gold-active"
                      >
                        Ganti Foto
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => ktpInputRef.current?.click()}
                    className={`w-full p-4 rounded-lg border-2 border-dashed text-center space-y-1 transition-colors ${errors.ktp
                        ? 'border-status-error/50 bg-status-error-bg/20'
                        : 'border-border bg-ivory/60 hover:border-gold'
                      }`}
                  >
                    <Upload className="w-5 h-5 mx-auto text-navy" />
                    <span className="block text-xs font-semibold text-navy">
                      Unggah atau Ambil Foto KTP
                    </span>
                    <span className="block text-[11px] text-ink-muted">
                      Format gambar (JPG, PNG, WebP) maks 5 MB. Tidak disimpan permanen.
                    </span>
                  </button>
                )}

                <input
                  ref={ktpInputRef}
                  type="file"
                  accept="image/*"
                  capture="environment"
                  onChange={handleKtpFileChange}
                  className="hidden"
                />

                {errors.ktp && (
                  <p className="text-[11px] text-status-error flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{errors.ktp}</span>
                  </p>
                )}
              </div>

              {/* Verifikasi Wajah (Kamera Depan Asli + Fallback Selfie) */}
              <FaceVerificationCapture
                previewUrl={facePreviewUrl}
                isVerified={faceVerified}
                onCapture={(url) => {
                  setFacePreviewUrl(url);
                  setFaceVerified(true);
                  clearError('face');
                }}
                onReset={() => {
                  if (facePreviewUrl && facePreviewUrl.startsWith('blob:')) {
                    URL.revokeObjectURL(facePreviewUrl);
                  }
                  setFacePreviewUrl(null);
                  setFaceVerified(false);
                }}
                error={errors.face}
              />

              {/* Tempat Lahir, Tanggal Lahir, Pekerjaan */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-navy mb-1.5">
                    Tempat Lahir <span className="text-status-error">*</span>
                  </label>
                  <input
                    type="text"
                    value={birthPlace}
                    onChange={(e) => {
                      setBirthPlace(e.target.value);
                      clearError('birthPlace');
                    }}
                    placeholder="Contoh: Jakarta"
                    className="auth-input-glow w-full px-3 py-2 text-sm bg-surface border border-border rounded-md text-navy placeholder:text-ink-muted/60 focus:outline-none"
                  />
                  {errors.birthPlace && (
                    <p className="text-[11px] text-status-error mt-1">
                      {errors.birthPlace}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-navy mb-1.5">
                    Tanggal Lahir <span className="text-status-error">*</span>
                  </label>
                  <input
                    type="date"
                    value={birthDate}
                    onChange={(e) => {
                      setBirthDate(e.target.value);
                      clearError('birthDate');
                    }}
                    className="auth-input-glow w-full px-3 py-2 text-sm bg-surface border border-border rounded-md text-navy focus:outline-none"
                  />
                  {errors.birthDate && (
                    <p className="text-[11px] text-status-error mt-1">
                      {errors.birthDate}
                    </p>
                  )}
                </div>
              </div>

              <Select
                label="Pekerjaan"
                value={occupation}
                onChange={(e) => {
                  setOccupation(e.target.value);
                  clearError('occupation');
                }}
                options={[
                  { value: 'Karyawan Swasta', label: 'Karyawan Swasta' },
                  { value: 'PNS', label: 'PNS' },
                  { value: 'Mahasiswa/Pelajar', label: 'Mahasiswa/Pelajar' },
                  { value: 'Lain-lain', label: 'Lain-lain' },
                ]}
                error={errors.occupation}
              />

              <div className="flex items-center justify-between gap-3 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  size="md"
                  iconLeft={ArrowLeft}
                  onClick={() => {
                    setErrors({});
                    setStep(2);
                  }}
                >
                  Kembali
                </Button>
                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  iconRight={ArrowRight}
                  className="flex-1"
                >
                  Selesaikan Pendaftaran
                </Button>
              </div>
            </form>
          )}

          {/* Footer */}
          <div className="pt-4 border-t border-border text-center text-xs text-ink-muted">
            Sudah punya akun?{' '}
            <Link
              to="/login"
              className="font-semibold text-navy hover:text-gold-active underline underline-offset-2 transition-colors"
            >
              Masuk
            </Link>
          </div>
        </div>
      )}

      {/* Modal Syarat & Ketentuan dan Kebijakan Privasi */}
      <TermsPrivacyModal
        isOpen={legalModalOpen}
        initialTab={legalModalTab}
        onClose={() => setLegalModalOpen(false)}
        onConfirmRead={() => {
          setHasReadLegal(true);
          setAgreed(true);
          clearError('agreed');
        }}
      />
    </AuthLayout>
  );
};
