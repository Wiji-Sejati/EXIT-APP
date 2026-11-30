import React, { useState, useMemo } from 'react';
import { HandCoins, Plus, Check } from 'lucide-react';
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
import requestsData from '@/mock/requests.json';

export const RequestsPage: React.FC = () => {
  const [screenState, setScreenState] = useState<ScreenState>('default');
  const [activeTab, setActiveTab] = useState('buy');
  const [instrumentFilter, setInstrumentFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);

  // Form State
  const [projectName, setProjectName] = useState('');
  const [targetAmount, setTargetAmount] = useState('');
  const [preferredTenor, setPreferredTenor] = useState('12 bulan');

  const currentList = activeTab === 'buy' ? requestsData.buyRequests : requestsData.sellRequests;

  const filteredList = useMemo(() => {
    return currentList.filter((item) => {
      if (instrumentFilter !== 'all' && item.instrument !== instrumentFilter) return false;
      if (statusFilter !== 'all' && item.status !== statusFilter) return false;
      return true;
    });
  }, [currentList, instrumentFilter, statusFilter]);

  const handleCreateRequest = (e: React.FormEvent) => {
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
          title="Belum ada permintaan take-over."
          description="Anda belum mengajukan permintaan take-over. Cari posisi di Marketplace atau buat permintaan take-over baru."
          actionLabel="+ Buat Permintaan Baru"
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
              { id: 'buy', label: 'Permintaan Saya (Beli)', count: requestsData.buyRequests.length },
              { id: 'sell', label: 'Permintaan Saya (Jual)', count: requestsData.sellRequests.length },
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
            Buat Permintaan Baru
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
              ]}
            />
          </div>
        </div>
      </Card>

      {/* List of DataRows */}
      <div className="space-y-2.5">
        {filteredList.map((req) => (
          <DataRow
            key={req.id}
            icon={HandCoins}
            title={req.title}
            subtitle={`${req.tenor} • ${req.partner}`}
            detail={`Diajukan: ${req.submittedDate}`}
            amount={req.nominal}
            statusText={req.status}
          />
        ))}
      </div>

      {/* Modal: Buat Permintaan Baru */}
      <Modal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        title="Buat Permintaan Take-over Baru"
        subtitle="Kirimkan spesifikasi instrumen yang ingin Anda ambil alih"
      >
        <form onSubmit={handleCreateRequest} className="space-y-4">
          <Input
            label="Kategori / Nama Proyek Idaman"
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            placeholder="Contoh: Pembiayaan UMKM Perdagangan"
            required
          />

          <Input
            label="Target Nominal Take-over (Rp)"
            value={targetAmount}
            onChange={(e) => setTargetAmount(e.target.value)}
            placeholder="Rp50.000.000"
            required
          />

          <Select
            label="Preferensi Tenor Maksimal"
            value={preferredTenor}
            onChange={(e) => setPreferredTenor(e.target.value)}
            options={[
              { value: '6 bulan', label: 'Maksimal 6 Bulan' },
              { value: '12 bulan', label: 'Maksimal 12 Bulan' },
              { value: '18 bulan', label: 'Maksimal 18 Bulan' },
              { value: '24 bulan', label: 'Maksimal 24 Bulan' },
            ]}
          />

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
              Kirim Permintaan
            </Button>
          </div>
        </form>
      </Modal>

      {/* Modal Sukses */}
      <Modal
        isOpen={isSuccessModalOpen}
        onClose={() => setIsSuccessModalOpen(false)}
        title="Permintaan Berhasil Dikirim"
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
          <h4 className="text-sm font-bold text-navy">Permintaan Anda Sedang Diproses</h4>
          <p className="text-xs text-ink-muted max-w-sm mx-auto leading-relaxed">
            Permintaan take-over baru Anda akan dicocokkan dengan posisi yang tersedia pada jaringan investor EXIT.
          </p>
        </div>
      </Modal>

      {/* State Switcher */}
      <StateController currentState={screenState} onStateChange={setScreenState} />
    </div>
  );
};
