import React, { useState, useMemo } from 'react';
import { Tag, Plus, Check } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Tabs } from '@/components/ui/Tabs';
import { Button } from '@/components/ui/Button';
import { Select } from '@/components/ui/Select';
import { Input } from '@/components/ui/Input';
import { DataRow } from '@/components/ui/DataRow';
import { Modal } from '@/components/ui/Modal';
import { SkeletonRow } from '@/components/ui/Skeleton';
import { EmptyState } from '@/components/ui/EmptyState';
import { StateController, ScreenState, ErrorState } from '@/components/common/StateController';
import offersData from '@/mock/offers.json';
import portfolioData from '@/mock/portfolio.json';

export const OffersPage: React.FC = () => {
  const [screenState, setScreenState] = useState<ScreenState>('default');
  const [activeTab, setActiveTab] = useState('sell');
  const [instrumentFilter, setInstrumentFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);

  // Form State
  const [selectedPosition, setSelectedPosition] = useState(portfolioData.positions[0]?.id || '');
  const [offerPrice, setOfferPrice] = useState('Rp65.000.000');
  const [offerNote, setOfferNote] = useState('');

  const currentList = activeTab === 'sell' ? offersData.myOffers : offersData.followedOffers;

  const filteredList = useMemo(() => {
    return currentList.filter((item) => {
      if (instrumentFilter !== 'all' && item.instrument !== instrumentFilter) return false;
      if (statusFilter !== 'all' && item.status !== statusFilter) return false;
      return true;
    });
  }, [currentList, instrumentFilter, statusFilter]);

  const handleCreateOffer = (e: React.FormEvent) => {
    e.preventDefault();
    setIsCreateModalOpen(false);
    setIsSuccessModalOpen(true);
  };

  if (screenState === 'loading') {
    return (
      <div className="space-y-6">
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <SkeletonRow key={i} />
          ))}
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

  if (screenState === 'empty' || filteredList.length === 0) {
    return (
      <div className="space-y-6">
        <EmptyState
          title="Belum ada penawaran. Buat penawaran pertama Anda."
          description="Anda belum memiliki penawaran posisi di pasar take-over. Buat penawaran baru dari instrumen portofolio Anda untuk mendapatkan likuiditas."
          actionLabel="+ Buat Penawaran Baru"
          onAction={() => setIsCreateModalOpen(true)}
        />
        <StateController currentState={screenState} onStateChange={setScreenState} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Top Bar: Tabs & Action Button */}
      <Card padding="sm" className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <Tabs
            tabs={[
              { id: 'sell', label: 'Penawaran Saya (Jual)', count: offersData.myOffers.length },
              { id: 'buy', label: 'Penawaran yang Saya Ikuti (Beli)', count: offersData.followedOffers.length },
            ]}
            activeTab={activeTab}
            onChange={setActiveTab}
          />

          <Button
            variant="primary"
            size="sm"
            iconLeft={Plus}
            onClick={() => setIsCreateModalOpen(true)}
          >
            Buat Penawaran Baru
          </Button>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center gap-3 pt-1 border-t border-border">
          <div className="w-44">
            <Select
              value={instrumentFilter}
              onChange={(e) => setInstrumentFilter(e.target.value)}
              options={[
                { value: 'all', label: 'Semua Instrumen' },
                { value: 'P2P Lending', label: 'P2P Lending' },
                { value: 'SCF', label: 'SCF' },
              ]}
            />
          </div>

          <div className="w-40">
            <Select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              options={[
                { value: 'all', label: 'Semua Status' },
                { value: 'Menunggu', label: 'Menunggu' },
                { value: 'Disetujui', label: 'Disetujui' },
                { value: 'Ditolak', label: 'Ditolak' },
                { value: 'Dalam Negosiasi', label: 'Dalam Negosiasi' },
              ]}
            />
          </div>
        </div>
      </Card>

      {/* List of DataRows */}
      <div className="space-y-2.5">
        {filteredList.map((offer) => (
          <DataRow
            key={offer.id}
            icon={Tag}
            title={offer.title}
            subtitle={`${offer.tenor} • ${offer.partner}`}
            detail={`${offer.instrument} • ${offer.date}`}
            amount={offer.nominal}
            selisihHarga={offer.selisihHarga}
            statusText={offer.status}
          />
        ))}
      </div>

      {/* Modal: Buat Penawaran Baru */}
      <Modal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        title="Buat Penawaran Pengalihan"
        subtitle="Tawarkan posisi investasi Anda ke pasar take-over EXIT"
      >
        <form onSubmit={handleCreateOffer} className="space-y-4">
          <Select
            label="Pilih Posisi Investasi yang Ingin Dialihkan"
            value={selectedPosition}
            onChange={(e) => setSelectedPosition(e.target.value)}
            options={portfolioData.positions.map((p) => ({
              value: p.id,
              label: `${p.title} (${p.nominal} - ${p.partner})`,
            }))}
            helperText="Posisi investasi harus berstatus aktif di portofolio Anda"
          />

          <Input
            label="Harga Penawaran yang Diajukan (Rp)"
            value={offerPrice}
            onChange={(e) => setOfferPrice(e.target.value)}
            placeholder="Rp65.000.000"
            helperText="Anda dapat memberikan diskon pengalihan untuk likuiditas lebih cepat"
            required
          />

          <div>
            <label className="block text-xs font-semibold text-navy mb-1.5">
              Catatan Penawaran (Opsional)
            </label>
            <textarea
              value={offerNote}
              onChange={(e) => setOfferNote(e.target.value)}
              placeholder="Contoh: Pengalihan cepat sebelum tanggal jatuh tempo kupon..."
              rows={3}
              className="w-full p-2.5 text-xs bg-surface border border-border rounded-md text-navy focus:outline-none focus:border-navy focus:ring-1 focus:ring-navy"
            />
          </div>

          <div className="pt-2 flex justify-end gap-2.5">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setIsCreateModalOpen(false)}
            >
              Batal
            </Button>
            <Button type="submit" variant="primary" size="sm">
              Ajukan Penawaran
            </Button>
          </div>
        </form>
      </Modal>

      {/* Modal Sukses */}
      <Modal
        isOpen={isSuccessModalOpen}
        onClose={() => setIsSuccessModalOpen(false)}
        title="Penawaran Berhasil Dibuat"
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
          <h4 className="text-sm font-bold text-navy">Penawaran Telah Didaftarkan ke Marketplace</h4>
          <p className="text-xs text-ink-muted max-w-sm mx-auto leading-relaxed">
            Posisi investasi Anda kini dapat dilihat oleh investor lain. Anda akan menerima notifikasi jika ada calon pembeli yang tertarik atau mengajukan negosiasi.
          </p>
        </div>
      </Modal>

      {/* State Switcher */}
      <StateController currentState={screenState} onStateChange={setScreenState} />
    </div>
  );
};
