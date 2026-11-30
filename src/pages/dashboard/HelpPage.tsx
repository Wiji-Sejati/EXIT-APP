import React, { useState, useMemo } from 'react';
import { Search, MessageSquare, Mail, Phone, BookOpen, Shield, Repeat, CreditCard } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Accordion } from '@/components/ui/Accordion';
import { Button } from '@/components/ui/Button';
import { SkeletonCard } from '@/components/ui/Skeleton';
import { StateController, ScreenState, ErrorState } from '@/components/common/StateController';
import faqData from '@/mock/faq.json';

export const HelpPage: React.FC = () => {
  const [screenState, setScreenState] = useState<ScreenState>('default');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categoryIcons = [BookOpen, Shield, Repeat, CreditCard];

  const filteredFaqs = useMemo(() => {
    return faqData.faqs.filter((item) => {
      if (selectedCategory && item.category !== selectedCategory) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return item.question.toLowerCase().includes(q) || item.answer.toLowerCase().includes(q);
      }
      return true;
    });
  }, [selectedCategory, searchQuery]);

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

  return (
    <div className="space-y-6">
      {/* Search Bar */}
      <Card padding="md" className="space-y-3">
        <div className="relative max-w-2xl">
          <Search className="w-4 h-4 absolute left-3 top-3 text-ink-muted pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari bantuan, misalnya 'cara take-over' atau 'verifikasi akun'"
            className="w-full pl-9 pr-4 py-2.5 text-xs md:text-sm bg-surface rounded-md border border-border text-navy placeholder:text-ink-muted/50 focus:outline-none focus:border-navy focus:ring-1 focus:ring-navy"
          />
        </div>
      </Card>

      {/* 4 Kartu Kategori Bantuan */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {faqData.categories.map((cat, idx) => {
          const Icon = categoryIcons[idx % categoryIcons.length];
          const isSelected = selectedCategory === cat.id;

          return (
            <div
              key={cat.id}
              onClick={() => setSelectedCategory(isSelected ? null : cat.id)}
              className={`
                p-4 rounded-lg border transition-all cursor-pointer space-y-2
                ${isSelected
                  ? 'bg-navy text-white border-navy shadow-sm'
                  : 'bg-surface text-ink border-border hover:border-navy/30 hover:shadow-card'
                }
              `}
            >
              <div
                className={`
                  w-8 h-8 rounded-md flex items-center justify-center
                  ${isSelected ? 'bg-white/10 text-gold' : 'bg-ivory text-navy border border-border'}
                `}
              >
                <Icon className="w-4 h-4" />
              </div>
              <h4 className="text-xs sm:text-sm font-bold leading-tight">{cat.title}</h4>
              <p className={`text-[11px] leading-relaxed ${isSelected ? 'text-white/75' : 'text-ink-muted'}`}>
                {cat.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* Bagian Bawah: FAQ Accordion (Kiri) & Hubungi Tim Support (Kanan) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Accordion FAQ */}
        <div className="lg:col-span-8">
          <Card padding="md" className="space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-border">
              <h3 className="text-sm font-bold text-navy">
                Pertanyaan yang Sering Ditanyakan (FAQ)
              </h3>
              {selectedCategory && (
                <button
                  type="button"
                  onClick={() => setSelectedCategory(null)}
                  className="text-[11px] text-gold hover:underline font-semibold"
                >
                  Tampilkan Semua Kategori
                </button>
              )}
            </div>

            {filteredFaqs.length > 0 ? (
              <Accordion
                defaultOpenId={filteredFaqs[0]?.id}
                items={filteredFaqs.map((f) => ({
                  id: f.id,
                  title: f.question,
                  content: f.answer,
                }))}
              />
            ) : (
              <div className="py-8 text-center space-y-2">
                <p className="text-xs text-ink-muted font-semibold">
                  Tidak ada hasil. Coba kata kunci lain.
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory(null);
                  }}
                >
                  Reset Pencarian
                </Button>
              </div>
            )}
          </Card>
        </div>

        {/* Hubungi Tim Support */}
        <div className="lg:col-span-4">
          <Card padding="md" className="space-y-4">
            <h3 className="text-sm font-bold text-navy pb-2 border-b border-border">
              Hubungi Tim Support
            </h3>

            <div className="space-y-3">
              {/* Live Chat */}
              <div className="p-3 bg-ivory rounded-md border border-border flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-navy text-gold flex items-center justify-center flex-shrink-0 mt-0.5">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <div className="space-y-0.5 text-xs">
                  <span className="font-bold text-navy block">
                    {faqData.supportContacts.liveChat.title}
                  </span>
                  <p className="text-ink-muted text-[11px]">
                    {faqData.supportContacts.liveChat.subtitle}
                  </p>
                  <Button variant="primary" size="sm" className="mt-2 text-[11px] h-7">
                    {faqData.supportContacts.liveChat.action}
                  </Button>
                </div>
              </div>

              {/* Email */}
              <div className="p-3 bg-ivory rounded-md border border-border flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-navy text-gold flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="space-y-0.5 text-xs">
                  <span className="font-bold text-navy block">
                    {faqData.supportContacts.email.title}
                  </span>
                  <p className="text-ink-muted text-[11px] font-mono">
                    {faqData.supportContacts.email.value}
                  </p>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="p-3 bg-ivory rounded-md border border-border flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-navy text-gold flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Phone className="w-4 h-4" />
                </div>
                <div className="space-y-0.5 text-xs">
                  <span className="font-bold text-navy block">
                    {faqData.supportContacts.whatsapp.title}
                  </span>
                  <p className="text-ink-muted text-[11px] font-mono">
                    {faqData.supportContacts.whatsapp.value}
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* State Switcher */}
      <StateController currentState={screenState} onStateChange={setScreenState} />
    </div>
  );
};
