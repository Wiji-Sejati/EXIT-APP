import React, { useState, useMemo } from 'react';
import { Clock, FileText, Download } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Select } from '@/components/ui/Select';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { SkeletonRow } from '@/components/ui/Skeleton';
import { EmptyState } from '@/components/ui/EmptyState';
import { StateController, ScreenState, ErrorState } from '@/components/common/StateController';
import activitiesData from '@/mock/activities.json';

export const ActivityPage: React.FC = () => {
  const [screenState, setScreenState] = useState<ScreenState>('default');
  const [activityTypeFilter, setActivityTypeFilter] = useState('all');
  const [instrumentFilter, setInstrumentFilter] = useState('all');
  const [downloadSuccessModal, setDownloadSuccessModal] = useState<string | null>(null);

  const filteredActivities = useMemo(() => {
    return activitiesData.activities.filter((item) => {
      if (activityTypeFilter !== 'all' && item.type !== activityTypeFilter) return false;
      if (instrumentFilter !== 'all' && item.instrument !== instrumentFilter) return false;
      return true;
    });
  }, [activityTypeFilter, instrumentFilter]);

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

  if (screenState === 'empty' || filteredActivities.length === 0) {
    return (
      <div className="space-y-6">
        <EmptyState
          title="Belum ada aktivitas."
          description="Riwayat transaksi pengalihan, persetujuan akta notaris, dan log perpindahan posisi akan tercatat di sini secara kronologis."
        />
        <StateController currentState={screenState} onStateChange={setScreenState} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Filter Bar */}
      <Card padding="sm" className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <div className="w-48">
            <Select
              value={activityTypeFilter}
              onChange={(e) => setActivityTypeFilter(e.target.value)}
              options={[
                { value: 'all', label: 'Semua Aktivitas' },
                { value: 'Take-over Berhasil', label: 'Take-over Berhasil' },
                { value: 'Permintaan Take-over', label: 'Permintaan Take-over' },
                { value: 'Negosiasi', label: 'Negosiasi' },
              ]}
            />
          </div>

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

        <p className="text-xs text-ink-muted">
          Menampilkan {filteredActivities.length} catatan audit
        </p>
      </Card>

      {/* List of Audit Activities */}
      <div className="space-y-3">
        {filteredActivities.map((act) => (
          <div
            key={act.id}
            className="p-4 bg-surface rounded-md border border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-navy/30 transition-colors"
          >
            <div className="flex items-start gap-3 min-w-0">
              <div className="w-10 h-10 rounded-full bg-ivory border border-border flex items-center justify-center text-navy flex-shrink-0 mt-0.5 sm:mt-0">
                <Clock className="w-5 h-5 text-navy" />
              </div>

              <div className="min-w-0 space-y-0.5">
                <div className="flex items-center gap-2">
                  <h4 className="text-xs sm:text-sm font-bold text-navy">{act.type}</h4>
                  <Badge variant={act.instrument === 'SCF' ? 'gold' : 'info'} size="sm">
                    {act.instrument}
                  </Badge>
                </div>
                <p className="text-xs text-ink-muted">{act.detail}</p>
                <p className="text-[11px] text-ink-muted/80">{act.date}</p>
              </div>
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-4 flex-shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-border/50">
              <div className="text-left sm:text-right">
                <p className="text-xs sm:text-sm font-bold text-navy">{act.nominal}</p>
                <div className="mt-0.5">
                  <Badge statusText={act.status}>{act.status}</Badge>
                </div>
              </div>

              {act.receipt && (
                <Button
                  variant="outline"
                  size="sm"
                  iconLeft={Download}
                  onClick={() => setDownloadSuccessModal(act.receipt)}
                  title="Unduh Tanda Terima Notaris"
                >
                  Unduh Akta
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Modal Unduh Dokumen */}
      {downloadSuccessModal && (
        <Modal
          isOpen={!!downloadSuccessModal}
          onClose={() => setDownloadSuccessModal(null)}
          title="Unduh Berita Acara Notaris"
          footer={
            <Button variant="primary" size="sm" onClick={() => setDownloadSuccessModal(null)}>
              Tutup
            </Button>
          }
        >
          <div className="text-center py-4 space-y-3">
            <div className="w-12 h-12 rounded-full bg-status-success-bg text-status-success flex items-center justify-center mx-auto">
              <FileText className="w-6 h-6" />
            </div>
            <h4 className="text-sm font-bold text-navy">Dokumen Resmi Tersedia</h4>
            <p className="text-xs text-ink-muted max-w-sm mx-auto leading-relaxed">
              Berkas <span className="font-semibold text-navy">{downloadSuccessModal}</span> telah disahkan secara digital dan tersimpan dalam brankas dokumen akun Anda.
            </p>
          </div>
        </Modal>
      )}

      {/* State Switcher */}
      <StateController currentState={screenState} onStateChange={setScreenState} />
    </div>
  );
};
