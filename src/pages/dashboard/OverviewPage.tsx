import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ChevronRight, TrendingUp } from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { Card } from '@/components/ui/Card';
import { StatCard } from '@/components/ui/StatCard';
import { Skeleton, SkeletonCard } from '@/components/ui/Skeleton';
import { EmptyState } from '@/components/ui/EmptyState';
import { StateController, ScreenState, ErrorState } from '@/components/common/StateController';
import overviewData from '@/mock/overview.json';

export const OverviewPage: React.FC = () => {
  const [screenState, setScreenState] = useState<ScreenState>('default');
  const navigate = useNavigate();

  if (screenState === 'loading') {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 space-y-4">
            <Skeleton className="h-44 w-full" />
            <Skeleton className="h-32 w-full" />
          </div>
          <div className="lg:col-span-7">
            <Skeleton className="h-80 w-full" />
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

  if (screenState === 'empty') {
    return (
      <div className="space-y-6">
        <EmptyState
          title="Belum ada posisi aktif"
          description="Portofolio Anda saat ini masih kosong. Mulai jelajahi instrumen yang tersedia di Marketplace untuk melakukan take-over posisi investasi pertama Anda."
          actionLabel="Buka Marketplace"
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
        {overviewData.stats.map((stat) => (
          <StatCard
            key={stat.id}
            variant={stat.variant === 'navy' ? 'navy' : 'default'}
            title={stat.title}
            value={stat.value}
            badge={stat.badge}
            subtext={stat.subtext}
          />
        ))}
      </div>

      {/* Grid 2 Kolom Bawah */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Kolom Kiri: Ringkasan Aktivitas & Banner Promosi */}
        <div className="lg:col-span-5 space-y-5">
          {/* Ringkasan Aktivitas */}
          <Card padding="md" className="space-y-3">
            <h2 className="text-xs font-bold text-navy uppercase tracking-wider">
              Ringkasan Aktivitas
            </h2>

            <div className="divide-y divide-border">
              {overviewData.activitiesSummary.map((act) => (
                <div
                  key={act.id}
                  onClick={() => navigate(act.route)}
                  className="py-3 flex items-center justify-between cursor-pointer group hover:bg-ivory/50 px-2 -mx-2 rounded transition-colors"
                >
                  <div className="space-y-0.5">
                    <p className="text-xs font-semibold text-navy group-hover:text-gold transition-colors">
                      {act.label}
                    </p>
                    <p className="text-[11px] text-ink-muted">
                      {act.detail}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-navy/5 text-navy font-bold text-xs flex items-center justify-center">
                      {act.count}
                    </span>
                    <ChevronRight className="w-4 h-4 text-ink-muted group-hover:text-navy transition-colors" />
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Banner Navy: Temukan Peluang Take-over */}
          <Card variant="navy" padding="md" className="relative overflow-hidden space-y-3">
            {/* Aksen kurva gold */}
            <div className="absolute -right-8 -bottom-8 w-40 h-40 pointer-events-none opacity-20">
              <svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
                <circle cx="50" cy="50" r="45" stroke="#D4A657" strokeWidth="3" />
                <path d="M10 50 Q 50 10 90 50" stroke="#D4A657" strokeWidth="2" />
              </svg>
            </div>

            <div className="relative z-10 space-y-2">
              <h3 className="text-base font-bold text-white">
                {overviewData.banner.title}
              </h3>
              <p className="text-xs text-white/75 leading-relaxed max-w-xs">
                {overviewData.banner.description}
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => navigate(overviewData.banner.ctaRoute)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-gold hover:bg-gold-hover text-navy text-xs font-semibold shadow-sm transition-colors"
                >
                  <span>{overviewData.banner.ctaLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-navy" />
                </button>
              </div>
            </div>
          </Card>
        </div>

        {/* Kolom Kanan: Performa Portofolio (Chart Recharts) */}
        <div className="lg:col-span-7">
          <Card padding="md" className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-2 border-b border-border">
              <div>
                <h2 className="text-sm font-bold text-navy">
                  Performa Portofolio
                </h2>
                <p className="text-xs text-ink-muted">
                  Perkembangan akumulasi nilai aset dalam jutaan rupiah
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-semibold bg-status-success-bg text-status-success">
                  <TrendingUp className="w-3.5 h-3.5" />
                  {overviewData.performance.growthBadge}
                </span>
                <span className="text-xs text-ink-muted font-medium border border-border rounded px-2 py-0.5 bg-ivory">
                  {overviewData.performance.period}
                </span>
              </div>
            </div>

            {/* Recharts Area Chart */}
            <div className="h-64 sm:h-72 w-full pt-2">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={overviewData.performance.data}
                  margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#D4A657" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#D4A657" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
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
                            <p>Rp{payload[0].value}.000.000</p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="#D4A657"
                    strokeWidth={2.5}
                    fillOpacity={1}
                    fill="url(#colorValue)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>
      </div>

      {/* State Switcher untuk Pengujian */}
      <StateController currentState={screenState} onStateChange={setScreenState} />
    </div>
  );
};
