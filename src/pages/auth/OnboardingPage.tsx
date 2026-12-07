import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  UserCheck,
  FileCheck,
  Building,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Checkbox } from '@/components/ui/Checkbox';
import { Stepper } from '@/components/ui/Stepper';
import { AuthLayout } from '@/components/auth/AuthLayout';
import { getUserProfile, saveUserProfile } from '@/services/userService';

export const OnboardingPage: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const navigate = useNavigate();
  const user = getUserProfile();

  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [phone, setPhone] = useState(user.phone);
  const [agreed, setAgreed] = useState(true);

  const [nik, setNik] = useState('3171************');
  const [bankName, setBankName] = useState('mandiri');
  const [accountNumber, setAccountNumber] = useState('1240008899221');
  const [stepError, setStepError] = useState<string | null>(null);

  const steps = [
    { id: 1, title: 'Data Akun', icon: UserCheck },
    { id: 2, title: 'Verifikasi', icon: FileCheck },
    { id: 3, title: 'Rekening', icon: Building },
    { id: 4, title: 'Selesai', icon: ShieldCheck },
  ];

  const handleNext = () => {
    setStepError(null);

    if (currentStep === 1) {
      if (!name.trim() || !email.trim() || !phone.trim()) {
        setStepError('Mohon lengkapi seluruh data akun.');
        return;
      }
      if (!agreed) {
        setStepError('Anda harus menyetujui Syarat & Ketentuan.');
        return;
      }
      saveUserProfile({
        name: name.trim(),
        nickname: name.trim().split(/\s+/)[0] || name.trim(),
        email: email.trim(),
        phone: phone.trim(),
      });
    }

    if (currentStep === 3 && !accountNumber.trim()) {
      setStepError('Mohon masukkan nomor rekening bank pencairan.');
      return;
    }

    setCurrentStep((prev) => Math.min(4, prev + 1));
  };

  const handleFinish = () => {
    saveUserProfile({
      verified: true,
      roleLabel: 'Investor Terverifikasi',
    });
    navigate('/app/overview');
  };

  return (
    <AuthLayout
      cardMaxWidthClass="max-w-[540px]"
      heroTitle={
        <>
          Lengkapi Profil <br />
          <span className="text-gold">Investor Anda.</span>
        </>
      }
      heroDescription="Lengkapi verifikasi identitas dan rekening pencairan untuk mulai bertransaksi di EXIT."
    >
      <div className="space-y-5">
        <div className="space-y-1">
          <h1 className="text-xl sm:text-2xl font-bold text-navy">
            Registrasi Investor
          </h1>
          <p className="text-xs text-ink-muted">
            Langkah {currentStep} dari 4 — {steps[currentStep - 1].title}
          </p>
        </div>

        <Stepper steps={steps} currentStep={currentStep} />

        {stepError && (
          <div className="p-3 bg-status-error-bg border border-status-error/25 rounded-md text-xs text-status-error font-medium">
            {stepError}
          </div>
        )}

        {currentStep === 1 && (
          <div key="onb-1" className="auth-step-enter space-y-4">
            <Input
              label="Nama Lengkap"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <Input
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Input
              label="Nomor Handphone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
            <Checkbox
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              label="Saya menyetujui Syarat & Ketentuan serta Kebijakan Privasi EXIT."
            />
          </div>
        )}

        {currentStep === 2 && (
          <div key="onb-2" className="auth-step-enter space-y-4">
            <Input
              label="NIK (16 Digit)"
              value={nik}
              onChange={(e) => setNik(e.target.value)}
              helperText="Data identitas hanya digunakan untuk proses verifikasi KYC"
            />
            <div className="p-3.5 bg-ivory rounded-md border border-border text-xs text-ink-muted">
              Status verifikasi identitas Anda siap dilanjutkan ke tahap rekening pencairan.
            </div>
          </div>
        )}

        {currentStep === 3 && (
          <div key="onb-3" className="auth-step-enter space-y-4">
            <Select
              label="Nama Bank"
              value={bankName}
              onChange={(e) => setBankName(e.target.value)}
              options={[
                { value: 'mandiri', label: 'Bank Mandiri' },
                { value: 'bca', label: 'Bank Central Asia (BCA)' },
                { value: 'bni', label: 'Bank Negara Indonesia (BNI)' },
                { value: 'bri', label: 'Bank Rakyat Indonesia (BRI)' },
                { value: 'bsi', label: 'Bank Syariah Indonesia (BSI)' },
              ]}
            />
            <Input
              label="Nomor Rekening Bank"
              value={accountNumber}
              onChange={(e) => setAccountNumber(e.target.value)}
              required
            />
            <Input
              label="Nama Pemilik Rekening"
              value={name}
              helperText="Sesuai identitas terdaftar"
              disabled
            />
          </div>
        )}

        {currentStep === 4 && (
          <div key="onb-4" className="auth-step-enter text-center py-4 space-y-4">
            <div className="w-14 h-14 rounded-full bg-status-success-bg text-status-success flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-bold text-navy">
                Pendaftaran Investor Selesai
              </h3>
              <p className="text-xs text-ink-muted max-w-sm mx-auto leading-relaxed">
                Akun Anda sudah dapat mengakses dashboard untuk menjelajahi portofolio dan penawaran di Marketplace.
              </p>
            </div>
          </div>
        )}

        <div className="pt-4 border-t border-border flex items-center justify-between gap-3">
          {currentStep > 1 && currentStep < 4 ? (
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentStep((prev) => Math.max(1, prev - 1))}
            >
              Kembali
            </Button>
          ) : (
            <div />
          )}

          {currentStep < 4 ? (
            <Button
              variant="primary"
              size="md"
              onClick={handleNext}
              iconRight={ArrowRight}
            >
              Lanjutkan
            </Button>
          ) : (
            <Button
              variant="primary"
              size="md"
              className="w-full"
              onClick={handleFinish}
            >
              Ke Dashboard
            </Button>
          )}
        </div>

        <div className="text-center text-xs text-ink-muted">
          Sudah punya akun?{' '}
          <Link
            to="/login"
            className="font-semibold text-navy hover:text-gold-active underline"
          >
            Masuk ke Akun
          </Link>
        </div>
      </div>
    </AuthLayout>
  );
};
