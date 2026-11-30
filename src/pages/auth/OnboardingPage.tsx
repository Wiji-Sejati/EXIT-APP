import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle2, Upload, ArrowRight, ShieldCheck, UserCheck, FileCheck, Building } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Checkbox } from '@/components/ui/Checkbox';
import { Stepper } from '@/components/ui/Stepper';
import { getUserProfile, saveUserProfile } from '@/services/userService';

export const OnboardingPage: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const navigate = useNavigate();
  const user = getUserProfile();

  // Form states
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [phone, setPhone] = useState(user.phone);
  const [password, setPassword] = useState('Password123!');
  const [confirmPassword, setConfirmPassword] = useState('Password123!');
  const [agreed, setAgreed] = useState(true);

  // Step 2
  const [nik, setNik] = useState('3171************');
  const [ktpUploaded, setKtpUploaded] = useState(true);
  const [selfieUploaded, setSelfieUploaded] = useState(true);

  // Step 3
  const [bankName, setBankName] = useState('mandiri');
  const [accountNumber, setAccountNumber] = useState('1240008899221');

  // Error state
  const [stepError, setStepError] = useState<string | null>(null);

  const steps = [
    { id: 1, title: 'Data Akun', icon: UserCheck },
    { id: 2, title: 'Verifikasi Identitas', icon: FileCheck },
    { id: 3, title: 'Data Rekening', icon: Building },
    { id: 4, title: 'Selesai', icon: ShieldCheck },
  ];

  const handleNext = () => {
    setStepError(null);

    if (currentStep === 1) {
      if (!name || !email || !phone) {
        setStepError('Mohon lengkapi seluruh data akun.');
        return;
      }
      if (password !== confirmPassword) {
        setStepError('Konfirmasi password belum sama.');
        return;
      }
      if (!agreed) {
        setStepError('Anda harus menyetujui Syarat & Ketentuan.');
        return;
      }
      saveUserProfile({ name, email, phone });
    }

    if (currentStep === 2) {
      if (!ktpUploaded || !selfieUploaded) {
        setStepError('Mohon unggah dokumen KTP dan swafoto untuk verifikasi.');
        return;
      }
    }

    if (currentStep === 3) {
      if (!accountNumber) {
        setStepError('Mohon masukkan nomor rekening bank pencairan.');
        return;
      }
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
    <div className="min-h-screen bg-ivory py-10 px-4 sm:px-6 lg:px-8 flex flex-col justify-between">
      <div className="max-w-xl mx-auto w-full space-y-6">
        {/* Header Logo & Judul */}
        <div className="text-center space-y-2">
          <Link to="/" className="inline-block">
            <img src="/logo-full.png" alt="EXIT Logo" className="h-9 mx-auto w-auto" />
          </Link>
          <h1 className="text-xl sm:text-2xl font-bold text-navy">
            Registrasi Investor
          </h1>
          <p className="text-xs text-ink-muted">
            Buat akun Anda untuk mulai berinvestasi di EXIT.
          </p>
        </div>

        {/* Stepper Card */}
        <div className="bg-surface p-4 sm:p-5 rounded-lg border border-border shadow-card">
          <Stepper steps={steps} currentStep={currentStep} />
        </div>

        {/* Form Body Card */}
        <div className="bg-surface p-6 sm:p-8 rounded-lg border border-border shadow-card space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-border">
            <span className="text-xs font-bold text-gold uppercase tracking-wider">
              Langkah {currentStep} dari 4
            </span>
            <span className="text-xs font-semibold text-navy">
              {steps[currentStep - 1].title}
            </span>
          </div>

          {stepError && (
            <div className="p-3 bg-status-error-bg border border-status-error/20 rounded-md text-xs text-status-error font-medium">
              {stepError}
            </div>
          )}

          {/* Step 1: Data Akun */}
          {currentStep === 1 && (
            <div className="space-y-4">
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

              <Input
                label="Buat Password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <Input
                label="Konfirmasi Password"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />

              <Checkbox
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                label="Saya menyetujui Syarat & Ketentuan serta Kebijakan Privasi EXIT."
              />
            </div>
          )}

          {/* Step 2: Verifikasi Identitas */}
          {currentStep === 2 && (
            <div className="space-y-4">
              <div className="p-3 bg-ivory rounded-md border border-border text-xs text-ink-muted">
                Lengkapi data untuk melanjutkan proses verifikasi.
              </div>

              <Input
                label="NIK (Nomor Induk Kependudukan 16 Digit)"
                value={nik}
                onChange={(e) => setNik(e.target.value)}
                helperText="Data Anda dienkripsi dan diverifikasi oleh pihak berwenang"
                disabled
              />

              {/* Upload Foto KTP */}
              <div className="space-y-1.5 text-left">
                <label className="block text-xs font-semibold text-navy">
                  Unggah Foto KTP
                </label>
                <div
                  onClick={() => setKtpUploaded(!ktpUploaded)}
                  className={`
                    p-4 rounded-md border-2 border-dashed text-center cursor-pointer transition-colors
                    ${ktpUploaded
                      ? 'border-status-success/50 bg-status-success-bg/30 text-status-success'
                      : 'border-border bg-ivory hover:border-navy/40 text-ink-muted'
                    }
                  `}
                >
                  <Upload className="w-5 h-5 mx-auto mb-1" />
                  <span className="text-xs font-semibold block">
                    {ktpUploaded ? '✓ KTP Berhasil Diunggah (ktp_wiji_sejati.jpg)' : 'Klik untuk mengunggah foto KTP asli'}
                  </span>
                  <span className="text-[10px] text-ink-muted">Format JPG/PNG maks 5MB</span>
                </div>
              </div>

              {/* Upload Swafoto */}
              <div className="space-y-1.5 text-left">
                <label className="block text-xs font-semibold text-navy">
                  Unggah Swafoto (Selfie) dengan KTP
                </label>
                <div
                  onClick={() => setSelfieUploaded(!selfieUploaded)}
                  className={`
                    p-4 rounded-md border-2 border-dashed text-center cursor-pointer transition-colors
                    ${selfieUploaded
                      ? 'border-status-success/50 bg-status-success-bg/30 text-status-success'
                      : 'border-border bg-ivory hover:border-navy/40 text-ink-muted'
                    }
                  `}
                >
                  <Upload className="w-5 h-5 mx-auto mb-1" />
                  <span className="text-xs font-semibold block">
                    {selfieUploaded ? '✓ Swafoto Berhasil Diunggah (selfie_verified.jpg)' : 'Klik untuk mengambil atau mengunggah swafoto'}
                  </span>
                  <span className="text-[10px] text-ink-muted">Wajah dan kartu KTP harus terlihat jelas</span>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Data Rekening */}
          {currentStep === 3 && (
            <div className="space-y-4">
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
                placeholder="1240008899221"
                required
              />

              <Input
                label="Nama Pemilik Rekening"
                value={name}
                helperText="Harus sesuai dengan nama identitas KTP Anda"
                disabled
              />
            </div>
          )}

          {/* Step 4: Selesai */}
          {currentStep === 4 && (
            <div className="text-center py-4 space-y-4">
              <div className="w-14 h-14 rounded-full bg-status-success-bg text-status-success flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div className="space-y-1">
                <h3 className="text-base font-bold text-navy">Pendaftaran Investor Selesai</h3>
                <p className="text-xs text-ink-muted max-w-sm mx-auto leading-relaxed">
                  Akun Anda sedang diverifikasi. Anda sudah dapat mengakses dashboard untuk menjelajahi portofolio dan penawaran di Marketplace.
                </p>
              </div>

              <div className="p-3.5 bg-ivory rounded-md border border-border text-xs text-left max-w-sm mx-auto space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-ink-muted">Nama Investor:</span>
                  <span className="font-bold text-navy">{name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-ink-muted">Email:</span>
                  <span className="font-semibold text-navy">{email}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-ink-muted">Status:</span>
                  <span className="font-semibold text-status-pending">Dalam Proses Verifikasi</span>
                </div>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="pt-4 border-t border-border flex items-center justify-between">
            {currentStep > 1 && currentStep < 4 ? (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentStep((prev) => Math.max(1, prev - 1))}
              >
                Kembali
              </Button>
            ) : <div />}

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
        </div>

        {/* Footer */}
        <div className="text-center text-xs text-ink-muted">
          Sudah punya akun?{' '}
          <Link to="/login" className="font-semibold text-navy hover:text-gold transition-colors">
            Masuk ke Akun
          </Link>
        </div>
      </div>
    </div>
  );
};
