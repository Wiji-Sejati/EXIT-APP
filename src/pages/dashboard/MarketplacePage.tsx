import React, { useState, useMemo } from 'react';
import { Search, ChevronRight, Check } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Tabs } from '@/components/ui/Tabs';
import { Select } from '@/components/ui/Select';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { SkeletonCard } from '@/components/ui/Skeleton';
import { EmptyState } from '@/components/ui/EmptyState';
import { StateController, ScreenState, ErrorState } from '@/components/common/StateController';
import offeringsData from '@/mock/offerings.json';

export const MarketplacePage: React.FC = () => {
  const [screenState, setScreenState] = useState<ScreenState>('default');
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [instrumentFilter, setInstrumentFilter] = useState('all');
  const [tenorFilter, setTenorFilter] = useState('all');
  const [returnFilter, setReturnFilter] = useState('all');
  const [partnerFilter, setPartnerFilter] = useState<string>('all');
  const [profileMatchOnly, setProfileMatchOnly] = useState(false);
  const [returnRange, setReturnRange] = useState(10);
  const [sortBy, setSortBy] = useState('highest-return');
  const [selectedOffering, setSelectedOffering] = useState<typeof offeringsData.offerings[0] | null>(null);
  const [isOfferSuccessModal, setIsOfferSuccessModal] = useState(false);

  // Filter logic
  const filteredOfferings = useMemo(() => {
    return offeringsData.offerings.filter((item) => {
      // Tab filter
      if (activeTab === 'p2p' && item.instrument !== 'P2P Lending') return false;
      if (activeTab === 'scf' && item.instrument !== 'SCF') return false;

      // Dropdown filter
      if (instrumentFilter !== 'all' && item.instrument !== instrumentFilter) return false;

      // Tenor filter
      if (tenorFilter === 'under-12' && item.tenorMonths >= 12) return false;
      if (tenorFilter === '12-18' && (item.tenorMonths < 12 || item.tenorMonths > 18)) return false;
      if (tenorFilter === 'above-18' && item.tenorMonths <= 18) return false;

      // Return filter
      if (returnFilter === 'above-11' && item.yieldNumber < 11) return false;
      if (returnFilter === 'above-12' && item.yieldNumber < 12) return false;

      // Partner filter
      if (partnerFilter !== 'all' && item.partnerName !== partnerFilter) return false;

      // Range return slider
      if (item.yieldNumber < returnRange) return false;

      // Search query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchTitle = item.title.toLowerCase().includes(query);
        const matchSector = item.sector.toLowerCase().includes(query);
        const matchPartner = item.partnerName.toLowerCase().includes(query);
        if (!matchTitle && !matchSector && !matchPartner) return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'highest-return') return b.yieldNumber - a.yieldNumber;
      if (sortBy === 'lowest-nominal') return a.amountNumber - b.amountNumber;
      if (sortBy === 'highest-nominal') return b.amountNumber - a.amountNumber;
      return 0;
    });
  }, [activeTab, instrumentFilter, tenorFilter, returnFilter, partnerFilter, returnRange, searchQuery, sortBy]);

  if (screenState === 'loading') {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {Array.from({ length: 6 }).map((_, i) => (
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

  if (screenState === 'empty' || filteredOfferings.length === 0) {
    return (
      <div className="space-y-6">
        <EmptyState
          title="Belum ada penawaran yang cocok. Ubah filter Anda."
          description="Coba setel ulang pencarian, rentang imbal hasil, atau pilih kategori instrumen lain untuk menampilkan posisi yang tersedia."
          actionLabel="Reset Semua Filter"
          onAction={() => {
            setActiveTab('all');
            setSearchQuery('');
            setInstrumentFilter('all');
            setTenorFilter('all');
            setReturnFilter('all');
            setPartnerFilter('all');
            setReturnRange(10);
            setScreenState('default');
          }}
        />
        <StateController currentState={screenState} onStateChange={setScreenState} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Search & Top Filters */}
      <Card padding="sm" className="space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-6 relative">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-ink-muted pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari posisi investasi..."
              className="w-full pl-9 pr-3 py-2 text-xs md:text-sm bg-surface rounded-md border border-border text-navy placeholder:text-ink-muted/50 focus:outline-none focus:border-navy focus:ring-1 focus:ring-navy"
            />
          </div>

          <div className="md:col-span-2">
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

          <div className="md:col-span-2">
            <Select
              value={tenorFilter}
              onChange={(e) => setTenorFilter(e.target.value)}
              options={[
                { value: 'all', label: 'Tenor' },
                { value: 'under-12', label: '< 12 Bulan' },
                { value: '12-18', label: '12 - 18 Bulan' },
                { value: 'above-18', label: '> 18 Bulan' },
              ]}
            />
          </div>

          <div className="md:col-span-2">
            <Select
              value={returnFilter}
              onChange={(e) => setReturnFilter(e.target.value)}
              options={[
                { value: 'all', label: 'Return' },
                { value: 'above-11', label: '> 11% p.a.' },
                { value: 'above-12', label: '> 12% p.a.' },
              ]}
            />
          </div>
        </div>

        {/* Category Tabs */}
        <div className="pt-1">
          <Tabs
            tabs={[
              { id: 'all', label: 'Semua Penawaran', count: offeringsData.summary.totalAvailable },
              { id: 'p2p', label: 'P2P Lending', count: 20 },
              { id: 'scf', label: 'SCF (Securities Crowdfunding)', count: 12 },
            ]}
            activeTab={activeTab}
            onChange={setActiveTab}
          />
        </div>
      </Card>

      {/* Main Layout: Filter Kiri + Grid Katalog Kanan */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Kolom Kiri: Filter Penawaran */}
        <div className="lg:col-span-3">
          <Card padding="md" className="space-y-5">
            <h3 className="text-xs font-bold text-navy uppercase tracking-wider">
              Filter Penawaran
            </h3>

            {/* Toggle Prioritas Profil */}
            <div className="space-y-1.5 pb-3 border-b border-border">
              <label className="flex items-center justify-between cursor-pointer">
                <span className="text-xs font-semibold text-navy leading-tight">
                  Prioritaskan yang Sesuai dengan Profil Saya
                </span>
                <input
                  type="checkbox"
                  checked={profileMatchOnly}
                  onChange={(e) => setProfileMatchOnly(e.target.checked)}
                  className="w-4 h-4 rounded text-navy border-border focus:ring-navy ml-2"
                />
              </label>
              <p className="text-[11px] text-ink-muted">
                Menampilkan penawaran yang sesuai profil risiko dan preferensi Anda.
              </p>
            </div>

            {/* Checkbox Mitra Investasi */}
            <div className="space-y-2 pb-3 border-b border-border">
              <p className="text-xs font-semibold text-navy">Mitra Investasi</p>
              <div className="space-y-1.5 text-xs text-ink">
                {['all', 'Mitra A', 'Mitra B', 'Mitra C', 'Mitra D'].map((p) => (
                  <label key={p} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="partner"
                      checked={partnerFilter === p}
                      onChange={() => setPartnerFilter(p)}
                      className="text-navy border-border focus:ring-navy"
                    />
                    <span className="capitalize">{p === 'all' ? 'Semua Mitra' : p}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Tingkat Return Range Slider */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="font-semibold text-navy">Tingkat Return Minimal</span>
                <span className="font-bold text-gold">{returnRange}% p.a.</span>
              </div>
              <input
                type="range"
                min="9"
                max="14"
                step="0.5"
                value={returnRange}
                onChange={(e) => setReturnRange(parseFloat(e.target.value))}
                className="w-full accent-navy cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-ink-muted">
                <span>9% p.a.</span>
                <span>14% p.a.</span>
              </div>
            </div>
          </Card>
        </div>

        {/* Kolom Kanan: Header & Grid Kartu Penawaran */}
        <div className="lg:col-span-9 space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold text-navy">
              {filteredOfferings.length} Penawaran Tersedia
            </p>
            <div className="flex items-center gap-2 text-xs">
              <span className="text-ink-muted hidden sm:inline">Urutkan:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-surface border border-border rounded px-2.5 py-1 text-xs text-navy font-semibold focus:outline-none cursor-pointer"
              >
                <option value="highest-return">Return Tertinggi</option>
                <option value="lowest-nominal">Nominal Terendah</option>
                <option value="highest-nominal">Nominal Tertinggi</option>
              </select>
            </div>
          </div>

          {/* Grid 3 Kolom Kartu */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {filteredOfferings.map((offering) => (
              <Card
                key={offering.id}
                padding="none"
                className="overflow-hidden flex flex-col justify-between hover:border-navy/40 hover:shadow-md transition-all group"
              >
                <div>
                  {/* Banner Gambar Placeholder dengan Tema Sektor */}
                  <div className="h-28 bg-navy relative p-3 flex flex-col justify-between text-white overflow-hidden">
                    <div className="absolute inset-0 opacity-20 pointer-events-none">
                      <svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
                        <path d="M0 80 Q 50 10 100 80" stroke="#D4A657" strokeWidth="2" />
                      </svg>
                    </div>
                    <div className="relative z-10 flex items-center justify-between">
                      <Badge variant={offering.instrument === 'SCF' ? 'gold' : 'info'} size="sm">
                        {offering.instrument}
                      </Badge>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-white/15 text-white/90 font-medium">
                        {offering.partnerName}
                      </span>
                    </div>
                    <p className="relative z-10 text-[10px] text-white/70">
                      Sektor: {offering.sector}
                    </p>
                  </div>

                  {/* Body Kartu */}
                  <div className="p-4 space-y-3">
                    <h4 className="text-xs font-bold text-navy leading-snug line-clamp-2 min-h-[32px]">
                      {offering.title}
                    </h4>

                    <div className="space-y-1.5 pt-1">
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-ink-muted">Nilai Posisi:</span>
                        <span className="font-bold text-navy">{offering.amount}</span>
                      </div>
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-ink-muted">Imbal Hasil:</span>
                        <span className="font-bold text-status-success">{offering.yieldRate}</span>
                      </div>
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-ink-muted">Tenor Sisa:</span>
                        <span className="font-semibold text-navy">{offering.tenor}</span>
                      </div>
                    </div>

                    {/* Progress Bar Take-over */}
                    <div className="space-y-1 pt-1">
                      <div className="flex justify-between text-[11px] text-ink-muted">
                        <span>Ketersediaan Posisi</span>
                        <span className="font-bold text-navy">{offering.progress}%</span>
                      </div>
                      <div className="w-full h-1.5 bg-ivory border border-border rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gold rounded-full transition-all"
                          style={{ width: `${offering.progress}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer Kartu: Tombol Lihat Detail */}
                <div className="p-4 pt-0">
                  <Button
                    variant="primary"
                    size="sm"
                    className="w-full"
                    iconRight={ChevronRight}
                    onClick={() => setSelectedOffering(offering)}
                  >
                    Lihat Detail
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Modal Detail Penawaran */}
      {selectedOffering && (
        <Modal
          isOpen={!!selectedOffering}
          onClose={() => setSelectedOffering(null)}
          title={selectedOffering.title}
          subtitle={`${selectedOffering.instrument} • Dikelola oleh ${selectedOffering.partnerName}`}
          maxWidth="lg"
          footer={
            <>
              <Button variant="outline" size="sm" onClick={() => setSelectedOffering(null)}>
                Kembali
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  setSelectedOffering(null);
                  setIsOfferSuccessModal(true);
                }}
              >
                Ajukan Penawaran
              </Button>
            </>
          }
        >
          <div className="space-y-4">
            <p className="text-xs text-ink-muted leading-relaxed">
              Periksa kembali informasi posisi sebelum mengajukan penawaran take-over:
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-3.5 bg-ivory rounded-md border border-border text-xs">
              <div>
                <span className="text-ink-muted block text-[11px]">Nominal Posisi</span>
                <span className="font-bold text-navy text-sm">{selectedOffering.amount}</span>
              </div>
              <div>
                <span className="text-ink-muted block text-[11px]">Imbal Hasil (Yield)</span>
                <span className="font-bold text-status-success text-sm">{selectedOffering.yieldRate}</span>
              </div>
              <div>
                <span className="text-ink-muted block text-[11px]">Tenor Sisa</span>
                <span className="font-semibold text-navy text-sm">{selectedOffering.tenor}</span>
              </div>
              <div>
                <span className="text-ink-muted block text-[11px]">Tingkat Risiko</span>
                <span className="font-semibold text-navy">{selectedOffering.riskGrade}</span>
              </div>
              <div className="col-span-2">
                <span className="text-ink-muted block text-[11px]">Biaya Administrasi</span>
                <span className="font-medium text-navy">{selectedOffering.fee}</span>
              </div>
            </div>

            <div className="space-y-1.5 text-xs">
              <h4 className="font-bold text-navy">Deskripsi Proyek & Posisi</h4>
              <p className="text-ink-muted leading-relaxed">{selectedOffering.description}</p>
            </div>

            <div className="p-3 bg-navy/5 rounded-md border border-navy/10 text-xs space-y-1">
              <span className="font-bold text-navy block">Mitigasi Risiko & Agunan</span>
              <p className="text-ink-muted">{selectedOffering.riskSummary}</p>
            </div>
          </div>
        </Modal>
      )}

      {/* Modal Sukses Pengajuan Penawaran */}
      {isOfferSuccessModal && (
        <Modal
          isOpen={isOfferSuccessModal}
          onClose={() => setIsOfferSuccessModal(false)}
          title="Pengajuan Penawaran Berhasil"
          footer={
            <Button variant="primary" size="sm" onClick={() => setIsOfferSuccessModal(false)}>
              Selesai
            </Button>
          }
        >
          <div className="text-center py-4 space-y-3">
            <div className="w-12 h-12 rounded-full bg-status-success-bg text-status-success flex items-center justify-center mx-auto">
              <Check className="w-6 h-6" />
            </div>
            <h4 className="text-sm font-bold text-navy">Permohonan Pengalihan Telah Dikirim</h4>
            <p className="text-xs text-ink-muted max-w-sm mx-auto leading-relaxed">
              Penawaran Anda sedang menunggu konfirmasi dari pihak penjual. Anda dapat memantau statusnya di menu My Requests.
            </p>
          </div>
        </Modal>
      )}

      {/* State Switcher */}
      <StateController currentState={screenState} onStateChange={setScreenState} />
    </div>
  );
};
