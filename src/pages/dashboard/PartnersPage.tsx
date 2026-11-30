import React, { useState } from 'react';
import { ChevronRight, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { SkeletonCard } from '@/components/ui/Skeleton';
import { EmptyState } from '@/components/ui/EmptyState';
import { StateController, ScreenState, ErrorState } from '@/components/common/StateController';
import partnersData from '@/mock/partners.json';

export const PartnersPage: React.FC = () => {
  const [screenState, setScreenState] = useState<ScreenState>('default');
  const [selectedPartner, setSelectedPartner] = useState<typeof partnersData.partners[0] | null>(null);

  if (screenState === 'loading') {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <SkeletonCard key={i} />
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

  if (screenState === 'empty' || partnersData.partners.length === 0) {
    return (
      <div className="space-y-6">
        <EmptyState
          title="Belum ada mitra terdaftar."
          description="Daftar mitra platform penyelenggara investasi resmi sedang dalam proses pembaruan data."
        />
        <StateController currentState={screenState} onStateChange={setScreenState} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Grid 4 Kolom Kartu Mitra */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {partnersData.partners.map((partner) => (
          <Card
            key={partner.id}
            padding="md"
            className="flex flex-col justify-between hover:border-navy/40 hover:shadow-md transition-all space-y-4"
          >
            <div className="space-y-3">
              {/* Logo / Monogram Box Placeholder */}
              <div className="h-16 rounded-md bg-ivory border border-border flex items-center justify-center p-3">
                <span className="text-base font-bold text-navy tracking-wide">
                  {partner.name}
                </span>
              </div>

              {/* Badges */}
              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                <Badge variant={partner.category === 'SCF' ? 'gold' : 'info'} size="sm">
                  {partner.category}
                </Badge>
                <Badge statusText={partner.badge} size="sm">
                  {partner.badge}
                </Badge>
              </div>

              <div className="space-y-1 text-xs">
                <p className="text-ink-muted line-clamp-2 leading-relaxed">
                  {partner.description}
                </p>
                <div className="pt-2 text-[11px] text-navy font-semibold flex justify-between">
                  <span>Volume Pengalihan:</span>
                  <span className="text-gold font-bold">{partner.volume}</span>
                </div>
              </div>
            </div>

            {/* Tombol Aksi */}
            <Button
              variant="outline"
              size="sm"
              className="w-full"
              iconRight={ChevronRight}
              onClick={() => setSelectedPartner(partner)}
            >
              Lihat Detail
            </Button>
          </Card>
        ))}
      </div>

      {/* Modal Detail Kemitraan */}
      {selectedPartner && (
        <Modal
          isOpen={!!selectedPartner}
          onClose={() => setSelectedPartner(null)}
          title={`Profil Resmi ${selectedPartner.name}`}
          subtitle={`Penyelenggara ${selectedPartner.category} • ${selectedPartner.badge}`}
          footer={
            <Button variant="primary" size="sm" onClick={() => setSelectedPartner(null)}>
              Tutup
            </Button>
          }
        >
          <div className="space-y-4">
            <div className="p-3.5 bg-ivory rounded-md border border-border flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-status-success flex-shrink-0 mt-0.5" />
              <div className="space-y-0.5 text-xs">
                <span className="font-bold text-navy block">Legalitas & Kepatuhan</span>
                <p className="text-ink-muted leading-relaxed">{selectedPartner.licenseInfo}</p>
              </div>
            </div>

            <div className="space-y-1.5 text-xs">
              <h4 className="font-bold text-navy">Tentang Platform</h4>
              <p className="text-ink-muted leading-relaxed">{selectedPartner.description}</p>
            </div>

            <div className="space-y-2 text-xs">
              <h4 className="font-bold text-navy">Layanan Terintegrasi di EXIT</h4>
              <ul className="space-y-1.5">
                {selectedPartner.services.map((srv, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-ink">
                    <CheckCircle2 className="w-3.5 h-3.5 text-status-success flex-shrink-0" />
                    <span>{srv}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2 border-t border-border flex justify-between text-xs">
              <span className="text-ink-muted">Total Posisi Terhubung:</span>
              <span className="font-bold text-navy">{selectedPartner.instrumentsCount} Instrumen</span>
            </div>
          </div>
        </Modal>
      )}

      {/* State Switcher */}
      <StateController currentState={screenState} onStateChange={setScreenState} />
    </div>
  );
};
