import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { Card } from '@/components/ui/Card';
import { StatCard } from '@/components/ui/StatCard';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Select } from '@/components/ui/Select';
import { Skeleton, SkeletonCard } from '@/components/ui/Skeleton';
import { EmptyState } from '@/components/ui/EmptyState';
import { StateController, ScreenState, ErrorState } from '@/components/common/StateController';
import portfolioData from '@/mock/portfolio.json';

export const PortfolioPage: React.FC = () => {
  const [screenState, setScreenState] = useState<ScreenState>('default');
  const [period, setPeriod] = useState('6m');
  const navigate = useNavigate();

  if (screenState === 'loading') {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Skeleton className="h-72 w-full" />
          <Skeleton className="h-72 w-full" />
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

  if (screenState === 'empty') {
    return (
      <div className="space-y-6">
        <EmptyState
          title="Portofolio Anda masih kosong."
          description="Anda belum memiliki instrumen investasi aktif. Kunjungi Marketplace untuk menemukan posisi investasi yang sesuai preferensi Anda."
          actionLabel="Ke Marketplace"
          onAction={() => navigate('/app/marketplace')}
        />
        <StateController currentState={screenState} onStateChange={setScreenState} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* 3 StatCards Baris Atas */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          variant="navy"
          title="Total Portofolio"
          value={portfolioData.summary.totalPortofolio}
          subtext="Total nilai aset investasi Anda"
        />
        <StatCard
          title="Total Imbal Hasil"
          value={portfolioData.summary.totalImbalHasil}
          badge="+8,21%"
          subtext="Akumulasi keuntungan tenor berjalan"
        />
        <StatCard
          title="Rata-rata Return"
          value={portfolioData.summary.rataRataReturn}
          subtext="Tertimbang per instrumen aktif"
        />
      </div>

      {/* Grid 2 Chart: Komposisi Donut & Performa Line */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Kiri: Komposisi Portofolio (Donut Chart) */}
        <div className="lg:col-span-5">
          <Card padding="md" className="space-y-4">
            <div className="pb-2 border-b border-border">
              <h2 className="text-sm font-bold text-navy">Komposisi Portofolio</h2>
              <p className="text-xs text-ink-muted">Distribusi instrumen berdasarkan alokasi dana</p>
            </div>

            <div className="h-56 w-full relative flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={portfolioData.allocation}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={80}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {portfolioData.allocation.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>

              {/* Text Tengah Donut */}
              <div className="absolute text-center pointer-events-none">
                <span className="text-[11px] text-ink-muted block leading-none">Total</span>
                <span className="text-xs font-bold text-navy">100%</span>
              </div>
            </div>

            {/* Legenda Komposisi */}
            <div className="space-y-2 pt-2 border-t border-border">
              {portfolioData.allocation.map((item) => (
                <div key={item.name} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-3 h-3 rounded-xs flex-shrink-0"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="font-semibold text-navy">{item.name}</span>
                    <span className="text-ink-muted">({item.value}%)</span>
                  </div>
                  <span className="font-bold text-navy">{item.nominal}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Kanan: Performa Portofolio (Line Chart) */}
        <div className="lg:col-span-7">
          <Card padding="md" className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-2 border-b border-border">
              <div>
                <h2 className="text-sm font-bold text-navy">Performa Portofolio</h2>
                <p className="text-xs text-ink-muted">Pertumbuhan nilai investasi (dalam jutaan rupiah)</p>
              </div>
              <div className="w-32">
                <Select
                  value={period}
                  onChange={(e) => setPeriod(e.target.value)}
                  options={[
                    { value: '6m', label: '6 Bulan' },
                    { value: '1y', label: '1 Tahun' },
                  ]}
                />
              </div>
            </div>

            <div className="h-64 sm:h-72 w-full pt-2">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={portfolioData.performance}
                  margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(8, 31, 59, 0.08)" vertical={false} />
                  <XAxis
                    dataKey="month"
                    stroke="rgba(8, 31, 59, 0.45)"
                    fontSize={11}
                    tickLine={false}
                    axisLine={{ stroke: 'rgba(8, 31, 59, 0.12)' }}
                  />
                  <YAxis
                    domain={[280, 340]}
                    stroke="rgba(8, 31, 59, 0.45)"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(v) => `${v}jt`}
                  />
                  <Tooltip
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        return (
                          <div className="bg-navy text-white text-xs p-2 rounded shadow-md border border-white/10 space-y-0.5">
                            <p className="font-semibold text-gold">{payload[0].payload.month} 2026</p>
                            <p>Nilai: Rp{payload[0].value}.000.000</p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="portofolio"
                    stroke="#081F3B"
                    strokeWidth={2.5}
                    dot={{ fill: '#081F3B', r: 3.5 }}
                    activeDot={{ fill: '#D4A657', r: 5 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>
      </div>

      {/* Tabel Posisi Investasi Aktif */}
      <Card padding="md" className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pb-3 border-b border-border gap-2">
          <div>
            <h3 className="text-sm font-bold text-navy">Daftar Posisi Aktif</h3>
            <p className="text-xs text-ink-muted">Instrumen yang dapat dialihkan ke Marketplace kapan saja</p>
          </div>
          <Button
            variant="primary"
            size="sm"
            onClick={() => navigate('/app/offers')}
          >
            Alihkan Posisi
          </Button>
        </div>

        <div className="divide-y divide-border">
          {portfolioData.positions.map((pos) => (
            <div
              key={pos.id}
              className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-ivory/50 px-2 -mx-2 rounded transition-colors"
            >
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <h4 className="text-xs sm:text-sm font-semibold text-navy">{pos.title}</h4>
                  <Badge variant={pos.instrument === 'SCF' ? 'gold' : 'info'} size="sm">
                    {pos.instrument}
                  </Badge>
                </div>
                <p className="text-xs text-ink-muted">
                  Mitra: {pos.partner} • Tenor sisa: {pos.tenorSisa} • Yield: {pos.yield}
                </p>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-4">
                <span className="text-xs sm:text-sm font-bold text-navy">{pos.nominal}</span>
                <Badge statusText={pos.status}>{pos.status}</Badge>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* State Switcher */}
      <StateController currentState={screenState} onStateChange={setScreenState} />
    </div>
  );
};
