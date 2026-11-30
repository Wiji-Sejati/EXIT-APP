import React, { useState, useMemo } from 'react';
import { MessageSquareQuote, CheckCircle2 } from 'lucide-react';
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
import negotiationsData from '@/mock/negotiations.json';

export const NegotiationsPage: React.FC = () => {
  const [screenState, setScreenState] = useState<ScreenState>('default');
  const [activeTab, setActiveTab] = useState('active');
  const [instrumentFilter, setInstrumentFilter] = useState('all');
  const [selectedNegotiation, setSelectedNegotiation] = useState<typeof negotiationsData.activeNegotiations[0] | null>(null);
  const [counterPrice, setCounterPrice] = useState('');
  const [actionSuccessMessage, setActionSuccessMessage] = useState<string | null>(null);

  const currentList = activeTab === 'active' ? negotiationsData.activeNegotiations : negotiationsData.historyNegotiations;

  const filteredList = useMemo(() => {
    return currentList.filter((item) => {
      if (instrumentFilter !== 'all' && item.instrument !== instrumentFilter) return false;
      return true;
    });
  }, [currentList, instrumentFilter]);

  const handleAccept = () => {
    setActionSuccessMessage('Penawaran harga berhasil disepakati. Berkas akta pengalihan sedang disiapkan untuk notarisasi.');
    setSelectedNegotiation(null);
  };

  const handleReject = () => {
    setActionSuccessMessage('Penawaran take-over telah ditolak. Status negosiasi diperbarui menjadi Dibatalkan.');
    setSelectedNegotiation(null);
  };

  if (screenState === 'loading') {
    return (
      <div className="space-y-6">
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => (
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
          title="Belum ada negosiasi aktif."
          description="Saat ini tidak ada permohonan tawar-menawar harga yang sedang berjalan. Semua transaksi yang disepakati akan tercatat di riwayat."
        />
        <StateController currentState={screenState} onStateChange={setScreenState} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Top Bar: Tabs & Filter */}
      <Card padding="sm" className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <Tabs
            tabs={[
              { id: 'active', label: 'Negosiasi Aktif', count: negotiationsData.activeNegotiations.length },
              { id: 'history', label: 'Riwayat Negosiasi', count: negotiationsData.historyNegotiations.length },
            ]}
            activeTab={activeTab}
            onChange={setActiveTab}
          />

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
        </div>
      </Card>

      {/* List of Negotiations */}
      <div className="space-y-2.5">
        {filteredList.map((neg) => (
          <DataRow
            key={neg.id}
            icon={MessageSquareQuote}
            title={neg.title}
            subtitle={`${neg.tenor} • Lawan Transaksi: ${neg.counterparty}`}
            detail={`Tawaran Terakhir: ${neg.latestOffer}`}
            amount={neg.nominal}
            statusText={neg.status}
            onClick={() => {
              setSelectedNegotiation(neg);
              setCounterPrice(neg.latestOffer);
            }}
          />
        ))}
      </div>

      {/* Modal Detail & Panel Negosiasi */}
      {selectedNegotiation && (
        <Modal
          isOpen={!!selectedNegotiation}
          onClose={() => setSelectedNegotiation(null)}
          title={`Negosiasi: ${selectedNegotiation.title}`}
          subtitle={`${selectedNegotiation.tenor} • Nilai Awal: ${selectedNegotiation.nominal}`}
          maxWidth="lg"
          footer={
            selectedNegotiation.status === 'Dalam Negosiasi' ? (
              <div className="w-full flex items-center justify-between">
                <Button variant="danger" size="sm" onClick={handleReject}>
                  Tolak Penawaran
                </Button>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => setSelectedNegotiation(null)}>
                    Tutup
                  </Button>
                  <Button variant="primary" size="sm" onClick={handleAccept}>
                    Setujui Penawaran
                  </Button>
                </div>
              </div>
            ) : (
              <Button variant="outline" size="sm" onClick={() => setSelectedNegotiation(null)}>
                Tutup
              </Button>
            )
          }
        >
          <div className="space-y-4">
            <div className="p-3 bg-ivory rounded-md border border-border text-xs text-ink-muted leading-relaxed">
              Tinjau perubahan harga dan ketentuan sebelum menyetujui penawaran. Kesepakatan harga akan mengikat kedua belah pihak secara hukum.
            </div>

            {/* Riwayat Tawaran / Timeline */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-navy uppercase tracking-wider">
                Riwayat Penawaran Harga
              </h4>
              <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
                {selectedNegotiation.history.map((h, idx) => (
                  <div key={idx} className="p-3 bg-surface rounded-md border border-border text-xs flex justify-between items-start">
                    <div className="space-y-0.5">
                      <span className="font-semibold text-navy block">{h.party}</span>
                      <p className="text-ink-muted">{h.note}</p>
                      <span className="text-[10px] text-ink-muted/70">{h.time}</span>
                    </div>
                    <span className="font-bold text-navy">{h.amount}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Form Balasan Penawaran */}
            {selectedNegotiation.status === 'Dalam Negosiasi' && (
              <div className="pt-2 border-t border-border space-y-2">
                <h4 className="text-xs font-bold text-navy">Kirim Tawaran Balasan (Counter-offer)</h4>
                <div className="flex gap-2">
                  <Input
                    value={counterPrice}
                    onChange={(e) => setCounterPrice(e.target.value)}
                    placeholder="Contoh: Rp73.000.000"
                  />
                  <Button
                    variant="secondary"
                    size="md"
                    onClick={() => {
                      setSelectedNegotiation(null);
                      setActionSuccessMessage(`Tawaran balik sebesar ${counterPrice} telah berhasil dikirim ke pihak lawan.`);
                    }}
                  >
                    Kirim Tawaran
                  </Button>
                </div>
              </div>
            )}
          </div>
        </Modal>
      )}

      {/* Modal Notifikasi Aksi */}
      {actionSuccessMessage && (
        <Modal
          isOpen={!!actionSuccessMessage}
          onClose={() => setActionSuccessMessage(null)}
          title="Konfirmasi Negosiasi"
          footer={
            <Button variant="primary" size="sm" onClick={() => setActionSuccessMessage(null)}>
              Mengerti
            </Button>
          }
        >
          <div className="text-center py-4 space-y-3">
            <div className="w-12 h-12 rounded-full bg-status-success-bg text-status-success flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <p className="text-xs text-ink-muted leading-relaxed max-w-sm mx-auto">
              {actionSuccessMessage}
            </p>
          </div>
        </Modal>
      )}

      {/* State Switcher */}
      <StateController currentState={screenState} onStateChange={setScreenState} />
    </div>
  );
};
