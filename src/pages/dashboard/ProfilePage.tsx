import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  User,
  Shield,
  Activity,
  Bell,
  Sliders,
  FileCheck,
  LogOut,
  CheckCircle2,
  Edit2,
  Check,
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Modal } from '@/components/ui/Modal';
import { SkeletonCard } from '@/components/ui/Skeleton';
import { StateController, ScreenState, ErrorState } from '@/components/common/StateController';
import { getUserProfile, saveUserProfile, logoutUser } from '@/services/userService';

export const ProfilePage: React.FC = () => {
  const [screenState, setScreenState] = useState<ScreenState>('default');
  const [activeMenu, setActiveMenu] = useState('profil');
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);

  const user = getUserProfile();
  const navigate = useNavigate();

  // Form State
  const [editName, setEditName] = useState(user.name);
  const [editPhone, setEditPhone] = useState(user.phone);
  const [editAddress, setEditAddress] = useState(user.address);

  const menuItems = [
    { id: 'profil', label: 'Profil Saya', icon: User },
    { id: 'keamanan', label: 'Keamanan Akun', icon: Shield },
    { id: 'risiko', label: 'Profil Risiko', icon: Activity },
    { id: 'notifikasi', label: 'Notifikasi', icon: Bell },
    { id: 'preferensi', label: 'Preferensi', icon: Sliders },
    { id: 'dokumen', label: 'Dokumen Saya', icon: FileCheck },
  ];

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    saveUserProfile({
      name: editName,
      phone: editPhone,
      address: editAddress,
    });
    setIsEditModalOpen(false);
    setIsSuccessModalOpen(true);
  };

  const handleConfirmLogout = () => {
    logoutUser();
    navigate('/login');
  };

  if (screenState === 'loading') {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4 space-y-4">
            <SkeletonCard />
          </div>
          <div className="lg:col-span-8 space-y-4">
            <SkeletonCard />
            <SkeletonCard />
          </div>
        </div>
        <StateController currentState={screenState} onStateChange={setScreenState} />
      </div>
    );
  }

  if (screenState === 'error') {
    return (
      <div className="space-y-6">
        <ErrorState onRetry={() => setScreenState('default')} />
        <StateController currentState={screenState} onStateChange={setScreenState} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Kolom Kiri: Menu Profil Vertikal & Info Singkat */}
        <div className="lg:col-span-4 space-y-4">
          {/* Kartu Profil Ringkas */}
          <Card padding="md" className="space-y-3 text-center sm:text-left flex flex-col sm:flex-row items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-navy text-gold flex items-center justify-center font-bold text-lg flex-shrink-0">
              WS
            </div>
            <div className="space-y-1 min-w-0">
              <h3 className="text-sm font-bold text-navy truncate">
                {user.name}
              </h3>
              <p className="text-xs text-ink-muted">Investor Terverifikasi</p>
              <Badge statusText="Akun Terverifikasi" size="sm">
                Akun Terverifikasi
              </Badge>
            </div>
          </Card>

          {/* Menu Navigasi Samping */}
          <Card padding="sm" className="divide-y divide-border">
            <div className="py-1 space-y-0.5">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeMenu === item.id;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveMenu(item.id)}
                    className={`
                      w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-xs font-semibold transition-colors text-left
                      ${isActive
                        ? 'bg-navy text-white'
                        : 'text-ink-muted hover:text-navy hover:bg-ivory'
                      }
                    `}
                  >
                    <Icon className={`w-4 h-4 ${isActive ? 'text-gold' : 'text-ink-muted'}`} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Logout Button */}
            <div className="pt-2">
              <button
                type="button"
                onClick={() => setIsLogoutModalOpen(true)}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-xs font-semibold text-status-error hover:bg-status-error-bg transition-colors text-left"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </button>
            </div>
          </Card>
        </div>

        {/* Kolom Kanan: Konten Tab Profil */}
        <div className="lg:col-span-8 space-y-5">
          {/* Kartu 1: Profil Saya */}
          <Card padding="md" className="space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-border">
              <div>
                <h3 className="text-sm font-bold text-navy">Profil Saya</h3>
                <p className="text-xs text-ink-muted">Kelola dan perbarui informasi data pribadi Anda.</p>
              </div>
              <Button
                variant="outline"
                size="sm"
                iconLeft={Edit2}
                onClick={() => setIsEditModalOpen(true)}
              >
                Edit Profil
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-3 bg-ivory rounded-md border border-border space-y-1">
                <span className="text-ink-muted block text-[11px]">Nama Lengkap</span>
                <span className="font-bold text-navy">{user.name}</span>
              </div>

              <div className="p-3 bg-ivory rounded-md border border-border space-y-1">
                <span className="text-ink-muted block text-[11px]">Nomor Telepon</span>
                <span className="font-bold text-navy">{user.phone}</span>
              </div>

              <div className="p-3 bg-ivory rounded-md border border-border space-y-1">
                <span className="text-ink-muted block text-[11px]">Email</span>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-navy">{user.email}</span>
                  <Badge statusText="Terverifikasi" size="sm">
                    Terverifikasi
                  </Badge>
                </div>
              </div>

              <div className="p-3 bg-ivory rounded-md border border-border space-y-1">
                <span className="text-ink-muted block text-[11px]">Alamat Domisili</span>
                <span className="font-semibold text-navy">{user.address}</span>
              </div>
            </div>
          </Card>

          {/* Baris Bawah Split: Verifikasi Akun & Profil Risiko */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Verifikasi Akun */}
            <Card padding="md" className="space-y-3">
              <h4 className="text-xs font-bold text-navy uppercase tracking-wider pb-2 border-b border-border">
                Verifikasi Akun
              </h4>

              <div className="space-y-2.5 text-xs">
                <div className="flex items-center justify-between p-2 bg-ivory rounded border border-border">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-status-success" />
                    <span className="font-medium text-navy">Verifikasi Identitas (KYC)</span>
                  </div>
                  <Badge statusText="Terverifikasi">Terverifikasi</Badge>
                </div>

                <div className="flex items-center justify-between p-2 bg-ivory rounded border border-border">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-status-success" />
                    <span className="font-medium text-navy">Verifikasi Rekening Bank</span>
                  </div>
                  <Badge statusText="Terverifikasi">Terverifikasi</Badge>
                </div>

                <div className="flex items-center justify-between p-2 bg-ivory rounded border border-border">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-status-success" />
                    <span className="font-medium text-navy">Verifikasi Investor</span>
                  </div>
                  <Badge statusText="Terverifikasi">Terverifikasi</Badge>
                </div>
              </div>
            </Card>

            {/* Profil Risiko Investor */}
            <Card padding="md" className="space-y-3">
              <h4 className="text-xs font-bold text-navy uppercase tracking-wider pb-2 border-b border-border">
                Profil Risiko Investor
              </h4>

              <div className="space-y-3 text-xs">
                <div>
                  <span className="text-ink-muted block text-[11px]">Tingkat Risiko Anda:</span>
                  <span className="text-base font-bold text-navy">
                    {user.riskProfile?.type || 'Moderate (Menengah)'}
                  </span>
                </div>

                {/* Gauge Bar */}
                <div className="space-y-1">
                  <div className="w-full h-2 bg-ivory border border-border rounded-full overflow-hidden flex">
                    <div className="h-full bg-status-success w-1/3" />
                    <div className="h-full bg-gold w-1/3" />
                    <div className="h-full bg-status-error/40 w-1/3" />
                  </div>
                  <div className="flex justify-between text-[10px] text-ink-muted">
                    <span>Konservatif</span>
                    <span className="font-bold text-navy">Moderat</span>
                    <span>Agresif</span>
                  </div>
                </div>

                <p className="text-[11px] text-ink-muted leading-relaxed">
                  {user.riskProfile?.description || 'Portofolio seimbang antara instrumen imbal hasil terukur dan likuiditas moderat.'}
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Modal Edit Profil */}
      <Modal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        title="Edit Profil Investor"
        subtitle="Perbarui data kontak dan domisili akun Anda"
      >
        <form onSubmit={handleSaveProfile} className="space-y-4">
          <Input
            label="Nama Lengkap"
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
            required
          />

          <Input
            label="Nomor Telepon"
            value={editPhone}
            onChange={(e) => setEditPhone(e.target.value)}
            required
          />

          <Input
            label="Alamat Domisili"
            value={editAddress}
            onChange={(e) => setEditAddress(e.target.value)}
            required
          />

          <div className="pt-2 flex justify-end gap-2.5">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setIsEditModalOpen(false)}
            >
              Batal
            </Button>
            <Button type="submit" variant="primary" size="sm">
              Simpan Perubahan
            </Button>
          </div>
        </form>
      </Modal>

      {/* Modal Konfirmasi Logout */}
      <Modal
        isOpen={isLogoutModalOpen}
        onClose={() => setIsLogoutModalOpen(false)}
        title="Konfirmasi Logout"
        footer={
          <>
            <Button variant="outline" size="sm" onClick={() => setIsLogoutModalOpen(false)}>
              Batal
            </Button>
            <Button variant="danger" size="sm" onClick={handleConfirmLogout}>
              Ya, Keluar
            </Button>
          </>
        }
      >
        <p className="text-xs text-ink-muted leading-relaxed">
          Keluar dari akun? Anda perlu masuk lagi untuk melanjutkan transaksi atau memantau posisi investasi di EXIT.
        </p>
      </Modal>

      {/* Modal Sukses Update */}
      <Modal
        isOpen={isSuccessModalOpen}
        onClose={() => setIsSuccessModalOpen(false)}
        title="Profil Berhasil Diperbarui"
        footer={
          <Button variant="primary" size="sm" onClick={() => setIsSuccessModalOpen(false)}>
            Selesai
          </Button>
        }
      >
        <div className="text-center py-4 space-y-3">
          <div className="w-12 h-12 rounded-full bg-status-success-bg text-status-success flex items-center justify-center mx-auto">
            <Check className="w-6 h-6" />
          </div>
          <h4 className="text-sm font-bold text-navy">Perubahan Telah Disimpan</h4>
          <p className="text-xs text-ink-muted max-w-sm mx-auto leading-relaxed">
            Informasi profil Anda telah berhasil disinkronkan ke seluruh sistem platform EXIT.
          </p>
        </div>
      </Modal>

      {/* State Switcher */}
      <StateController currentState={screenState} onStateChange={setScreenState} />
    </div>
  );
};
