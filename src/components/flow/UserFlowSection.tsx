import React, { useState } from 'react';
import { GitMerge } from 'lucide-react';
import { USER_FLOW_DATA } from './userFlowData';
import { UserFlowCard } from './UserFlowCard';

export const UserFlowSection: React.FC = () => {
  // Default: semua tertutup, kecuali UF 1 terbuka
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({
    'uf-1': true,
  });

  const handleToggle = (id: string) => {
    setOpenIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section
      id="alur-flow"
      className="py-16 sm:py-20 px-4 sm:px-8 lg:px-12 bg-ivory border-t border-border"
    >
      <div className="max-w-content mx-auto space-y-8">
        {/* Header Section */}
        <div className="text-center space-y-2.5 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-navy text-gold text-xs font-semibold">
            <GitMerge className="w-3.5 h-3.5" />
            <span>Dokumentasi Alur Produk</span>
          </div>
          <h2 className="text-h2 sm:text-3xl font-semibold text-navy">
            Alur Flow EXIT
          </h2>
          <p className="text-body-sm font-normal text-ink-muted">
            Panduan visual tahapan perjalanan pengguna di platform EXIT (Early Investment Take Over), mulai dari akses awal hingga penyelesaian transaksi.
          </p>
        </div>

        {/* Daftar 8 Kartu Accordion Berurutan Vertikal (UF 1 - UF 8) */}
        <div className="max-w-4xl mx-auto space-y-3.5">
          {USER_FLOW_DATA.map((flow) => (
            <UserFlowCard
              key={flow.id}
              flow={flow}
              isOpen={Boolean(openIds[flow.id])}
              onToggle={() => handleToggle(flow.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
