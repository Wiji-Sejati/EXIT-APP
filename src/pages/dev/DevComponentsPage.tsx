import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Tag, ShieldCheck, Mail, Lock } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Checkbox } from '@/components/ui/Checkbox';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { StatCard } from '@/components/ui/StatCard';
import { DataRow } from '@/components/ui/DataRow';
import { Tabs } from '@/components/ui/Tabs';
import { Stepper } from '@/components/ui/Stepper';
import { Accordion } from '@/components/ui/Accordion';
import { SkeletonCard, SkeletonRow } from '@/components/ui/Skeleton';
import { EmptyState } from '@/components/ui/EmptyState';
import { Modal } from '@/components/ui/Modal';
import { StateController, ScreenState, ErrorState } from '@/components/common/StateController';

export const DevComponentsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('tab-1');
  const [currentStep, setCurrentStep] = useState(2);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [screenState, setScreenState] = useState<ScreenState>('default');

  return (
    <div className="p-4 sm:p-8 max-w-content mx-auto space-y-8 bg-ivory min-h-screen text-ink">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pb-4 border-b border-border gap-4">
        <div>
          <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-gold/20 text-navy">
            FASE 1: KOMPONEN BERSAMA
          </span>
          <h1 className="text-2xl font-bold text-navy mt-1">Galeri Komponen EXIT</h1>
          <p className="text-xs text-ink-muted">
            Katalog pengujian seluruh komponen UI bersama dan token desain.
          </p>
        </div>
        <Link
          to="/app/overview"
          className="px-3.5 py-2 text-xs font-semibold bg-navy text-white rounded-md hover:bg-navy-light w-fit"
        >
          Ke Dashboard Overview
        </Link>
      </div>

      {/* 1. Buttons */}
      <Card padding="md" className="space-y-4">
        <h2 className="text-sm font-bold text-navy uppercase tracking-wider">1. Button</h2>
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="primary" iconRight={ArrowRight}>
            Primary Gold (Aksi Utama)
          </Button>
          <Button variant="secondary">
            Secondary Outline
          </Button>
          <Button variant="outline" iconLeft={Tag}>
            Tertiary Outline
          </Button>
          <Button variant="ghost">
            Ghost Button
          </Button>
          <Button variant="danger">
            Danger Button
          </Button>
          <Button variant="primary" isLoading>
            Loading Button
          </Button>
          <Button variant="primary" disabled>
            Disabled Button
          </Button>
        </div>
      </Card>

      {/* 2. Badges (Status Teks + Warna) */}
      <Card padding="md" className="space-y-4">
        <h2 className="text-sm font-bold text-navy uppercase tracking-wider">2. Badge Status (Teks + Warna Wajib)</h2>
        <div className="flex flex-wrap items-center gap-2.5">
          <Badge statusText="Selesai">Selesai</Badge>
          <Badge statusText="Disetujui">Disetujui</Badge>
          <Badge statusText="Mitra Resmi">Mitra Resmi</Badge>
          <Badge statusText="Terverifikasi">Terverifikasi</Badge>
          <Badge statusText="Menunggu">Menunggu</Badge>
          <Badge statusText="Dalam Proses">Dalam Proses</Badge>
          <Badge statusText="Dalam Negosiasi">Dalam Negosiasi</Badge>
          <Badge statusText="Ditolak">Ditolak</Badge>
          <Badge statusText="Dibatalkan">Dibatalkan</Badge>
          <Badge statusText="Disepakati">Disepakati</Badge>
          <Badge statusText="Informasi">Informasi</Badge>
          <Badge variant="gold">Aksen Gold</Badge>
        </div>
      </Card>

      {/* 3. Inputs & Forms */}
      <Card padding="md" className="space-y-4">
        <h2 className="text-sm font-bold text-navy uppercase tracking-wider">3. Input, Select & Checkbox</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Input
            label="Email"
            placeholder="nama@email.com"
            iconLeft={Mail}
            helperText="Gunakan email aktif investor"
          />
          <Input
            label="Password"
            type="password"
            placeholder="Masukkan password"
            iconLeft={Lock}
            error="Password minimal 8 karakter"
          />
          <Select
            label="Pilih Instrumen"
            options={[
              { value: 'all', label: 'Semua Instrumen' },
              { value: 'p2p', label: 'P2P Lending' },
              { value: 'scf', label: 'Securities Crowdfunding' },
            ]}
          />
        </div>
        <div className="pt-2">
          <Checkbox
            label="Saya setuju dengan Syarat & Ketentuan serta Kebijakan Privasi EXIT."
            defaultChecked
          />
        </div>
      </Card>

      {/* 4. StatCards */}
      <Card padding="md" className="space-y-4">
        <h2 className="text-sm font-bold text-navy uppercase tracking-wider">4. StatCard</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <StatCard
            variant="navy"
            title="Nilai Portofolio"
            value="Rp325.000.000"
            subtext="Total nilai aset aktif"
            icon={ShieldCheck}
          />
          <StatCard
            title="Total Imbal Hasil"
            value="Rp26.715.000"
            badge="+8,21%"
            subtext="Akumulasi imbal hasil berjalan"
          />
          <StatCard
            title="Posisi Aktif"
            value="8 Posisi"
            subtext="Tersebar di 2 mitra kustodian"
            icon={Tag}
          />
        </div>
      </Card>

      {/* 5. DataRows */}
      <Card padding="md" className="space-y-4">
        <h2 className="text-sm font-bold text-navy uppercase tracking-wider">5. DataRow (Tabel Transaksi & Penawaran)</h2>
        <div className="space-y-2">
          <DataRow
            icon={Tag}
            title="Take-over Proyek UMKM"
            subtitle="Tenor 12 bulan"
            detail="Yield 11,4% p.a."
            amount="Rp75.000.000"
            selisihHarga="-2,1%"
            statusText="Menunggu"
            onClick={() => { }}
          />
          <DataRow
            icon={Tag}
            title="Take-over Proyek Logistik"
            subtitle="Tenor 18 bulan"
            detail="Yield 12,5% p.a."
            amount="Rp100.000.000"
            statusText="Disetujui"
            onClick={() => { }}
          />
          <DataRow
            icon={Tag}
            title="Take-over Produksi"
            subtitle="Tenor 9 bulan"
            detail="Yield 10,5% p.a."
            amount="Rp50.000.000"
            statusText="Dibatalkan"
            onClick={() => { }}
          />
        </div>
      </Card>

      {/* 6. Tabs & Stepper */}
      <Card padding="md" className="space-y-6">
        <div>
          <h2 className="text-sm font-bold text-navy uppercase tracking-wider mb-3">6. Tabs Navigasi</h2>
          <Tabs
            tabs={[
              { id: 'tab-1', label: 'Penawaran Saya (Jual)', count: 3 },
              { id: 'tab-2', label: 'Penawaran yang Saya Ikuti (Beli)', count: 2 },
              { id: 'tab-3', label: 'Riwayat Selesai' },
            ]}
            activeTab={activeTab}
            onChange={setActiveTab}
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-bold text-navy uppercase tracking-wider">7. Stepper (Langkah n dari 4)</h2>
            <div className="flex gap-2">
              <Button size="sm" variant="outline" onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}>
                Prev
              </Button>
              <Button size="sm" variant="primary" onClick={() => setCurrentStep(Math.min(4, currentStep + 1))}>
                Next
              </Button>
            </div>
          </div>
          <Stepper
            currentStep={currentStep}
            steps={[
              { id: 1, title: 'Data Akun' },
              { id: 2, title: 'Verifikasi Identitas' },
              { id: 3, title: 'Data Rekening' },
              { id: 4, title: 'Selesai' },
            ]}
          />
        </div>
      </Card>

      {/* 7. Accordion */}
      <Card padding="md" className="space-y-4">
        <h2 className="text-sm font-bold text-navy uppercase tracking-wider">8. Accordion (FAQ)</h2>
        <Accordion
          defaultOpenId="faq-1"
          items={[
            {
              id: 'faq-1',
              title: 'Apa itu EXIT dan bagaimana cara kerjanya?',
              content: 'EXIT adalah platform take-over posisi investasi terstruktur yang memungkinkan investor mengalihkan hak dan kewajiban instrumen investasinya kepada pihak lain secara legal dan transparan.',
            },
            {
              id: 'faq-2',
              title: 'Bagaimana cara melakukan take-over posisi investasi?',
              content: 'Pilih instrumen di Marketplace, tinjau ringkasan tenor dan imbal hasil, lalu klik Ajukan Penawaran untuk memulai proses negosiasi atau pengikatan notariil.',
            },
          ]}
        />
      </Card>

      {/* 8. Skeletons & Empty State */}
      <Card padding="md" className="space-y-4">
        <h2 className="text-sm font-bold text-navy uppercase tracking-wider">9. Skeleton Loading & Empty State</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <SkeletonCard />
          <EmptyState
            title="Belum ada penawaran aktif"
            description="Mulai jelajahi posisi investasi yang tersedia di marketplace untuk melakukan take-over."
            actionLabel="Buka Marketplace"
            onAction={() => { }}
          />
        </div>
        <SkeletonRow />
      </Card>

      {/* 9. Modal Test */}
      <Card padding="md" className="space-y-4">
        <h2 className="text-sm font-bold text-navy uppercase tracking-wider">10. Modal Dialog</h2>
        <Button variant="primary" onClick={() => setIsModalOpen(true)}>
          Buka Contoh Modal Detail
        </Button>

        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title="Detail Posisi Investasi"
          subtitle="Pembiayaan Perdagangan Bahan Baku UMKM"
          footer={
            <>
              <Button variant="outline" onClick={() => setIsModalOpen(false)}>
                Tutup
              </Button>
              <Button variant="primary" onClick={() => setIsModalOpen(false)}>
                Ajukan Penawaran
              </Button>
            </>
          }
        >
          <div className="space-y-3">
            <p className="text-xs text-ink-muted">
              Periksa kembali informasi posisi sebelum mengajukan penawaran take-over:
            </p>
            <div className="p-3 bg-ivory rounded-md border border-border space-y-1.5 text-xs">
              <div className="flex justify-between">
                <span className="text-ink-muted">Nominal Posisi:</span>
                <span className="font-bold text-navy">Rp75.000.000</span>
              </div>
              <div className="flex justify-between">
                <span className="text-ink-muted">Tenor Sisa:</span>
                <span className="font-semibold text-navy">12 Bulan</span>
              </div>
              <div className="flex justify-between">
                <span className="text-ink-muted">Yield Efektif:</span>
                <span className="font-semibold text-status-success">11,4% p.a.</span>
              </div>
            </div>
          </div>
        </Modal>
      </Card>

      {/* State Controller Preview */}
      {screenState === 'error' && (
        <ErrorState onRetry={() => setScreenState('default')} />
      )}

      <StateController
        currentState={screenState}
        onStateChange={setScreenState}
      />
    </div>
  );
};
