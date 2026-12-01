import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  ShieldCheck,
  Repeat,
  Zap,
  Layers,
  Menu,
  X,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Accordion } from '@/components/ui/Accordion';
import { UserFlowSection } from '@/components/flow/UserFlowSection';

export const LandingPage: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const features = [
    {
      icon: Zap,
      title: 'Early Liquidity',
      description: 'Akses likuiditas sebelum jatuh tempo dengan mekanisme pengalihan posisi yang aman dan tertata.',
    },
    {
      icon: ShieldCheck,
      title: 'Terpercaya & Aman',
      description: 'Sesuai regulasi OJK dan berstandar kepatuhan KYC/AML bersama lembaga notaris rekanan resmi.',
    },
    {
      icon: Layers,
      title: 'Multi-Platform',
      description: 'Terintegrasi dengan berbagai mitra investasi penyelenggara fintech lending dan securities crowdfunding.',
    },
    {
      icon: Repeat,
      title: 'Transparan',
      description: 'Informasi investasi yang jelas dan lengkap tanpa biaya tersembunyi atau janji imbal hasil fiktif.',
    },
  ];

  const steps = [
    {
      number: '01',
      title: 'Temukan Posisi',
      description: 'Pilih instrumen investasi aktif di katalog Marketplace EXIT sesuai preferensi tenor dan tingkat imbal hasil.',
    },
    {
      number: '02',
      title: 'Ajukan & Negosiasi',
      description: 'Ajukan harga penawaran pengalihan secara langsung atau sepakati klausul melalui fitur negosiasi resmi.',
    },
    {
      number: '03',
      title: 'Selesaikan Pengalihan',
      description: 'Penyelesaian berita acara notaris digital, pemindahan dana aman lewat escrow, dan penerimaan hak imbal hasil.',
    },
  ];

  return (
    <div id="beranda" className="min-h-screen bg-ivory text-ink flex flex-col font-sans">
      {/* Sticky Top Navbar */}
      <header className="h-topbar bg-surface border-b border-border sticky top-0 z-40 px-4 sm:px-8 lg:px-12 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link to="/" className="flex items-center">
            <img src="/logo-full.png" alt="EXIT Logo" className="h-9 w-auto" />
          </Link>

          {/* Desktop Navigation Links (Anchor Scroll) */}
          <nav className="hidden md:flex items-center gap-6 text-xs font-semibold text-navy">
            <button
              type="button"
              onClick={() => scrollToSection('beranda')}
              className="hover:text-gold transition-colors"
            >
              Beranda
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('fitur')}
              className="hover:text-gold transition-colors"
            >
              Fitur
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('cara-kerja')}
              className="hover:text-gold transition-colors"
            >
              Cara Kerja
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('mitra')}
              className="hover:text-gold transition-colors"
            >
              Mitra
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('faq')}
              className="hover:text-gold transition-colors"
            >
              FAQ
            </button>
          </nav>
        </div>

        {/* Right CTA Buttons */}
        <div className="flex items-center gap-2.5">
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate('/login')}
          >
            Masuk
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={() => navigate('/register')}
          >
            Daftar
          </Button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-1.5 text-navy hover:bg-ivory rounded"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-surface border-b border-border p-4 space-y-2 z-30 shadow-md">
          <button
            type="button"
            onClick={() => scrollToSection('beranda')}
            className="w-full text-left py-2 text-xs font-semibold text-navy hover:text-gold"
          >
            Beranda
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('fitur')}
            className="w-full text-left py-2 text-xs font-semibold text-navy hover:text-gold"
          >
            Fitur
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('cara-kerja')}
            className="w-full text-left py-2 text-xs font-semibold text-navy hover:text-gold"
          >
            Cara Kerja
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('mitra')}
            className="w-full text-left py-2 text-xs font-semibold text-navy hover:text-gold"
          >
            Mitra
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('faq')}
            className="w-full text-left py-2 text-xs font-semibold text-navy hover:text-gold"
          >
            FAQ
          </button>
        </div>
      )}

      {/* Hero Section: Bidang Navy + Sweep Gold */}
      <section className="relative bg-navy text-white overflow-hidden py-16 sm:py-24 lg:py-28 px-4 sm:px-8 lg:px-12">
        {/* Sweep Gold SVG Kurva Halus */}
        <div className="absolute inset-0 pointer-events-none opacity-70" aria-hidden="true">
          <svg
            className="w-full h-full object-cover"
            viewBox="0 0 1200 600"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
          >
            <path
              d="M-100 350 C 300 150, 600 550, 1300 200"
              className="stroke-gold"
              strokeWidth="2.5"
              strokeOpacity="0.6"
            />
            <path
              d="M-50 400 C 350 200, 650 600, 1350 250"
              className="stroke-gold"
              strokeWidth="1.5"
              strokeOpacity="0.3"
            />
            <circle
              cx="1000"
              cy="250"
              r="220"
              className="stroke-gold"
              strokeWidth="1"
              strokeOpacity="0.2"
            />
          </svg>
        </div>

        <div className="relative z-10 max-w-content mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-gold text-xs font-semibold border border-white/15">
              <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
              Platform Likuiditas Posisi Investasi Terpercaya
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Wujudkan Likuiditas <br />
              Investasi <span className="text-gold">Lebih Fleksibel</span>
            </h1>

            <p className="text-sm sm:text-base text-white/80 max-w-2xl leading-relaxed font-normal">
              EXIT adalah platform take-over posisi investasi yang menghubungkan investor dengan peluang likuiditas secara transparan dan terstruktur.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Button
                variant="primary"
                size="lg"
                iconRight={ArrowRight}
                onClick={() => navigate('/register')}
              >
                Mulai Investasi
              </Button>

              <Button
                variant="secondary"
                size="lg"
                className="border-white/30 text-white hover:bg-white/10 hover:text-white"
                onClick={() => scrollToSection('cara-kerja')}
              >
                Pelajari Cara Kerja
              </Button>
            </div>
          </div>

          {/* Quick Metrics Card di Sisi Hero */}
          <div className="lg:col-span-4 hidden lg:block">
            <div className="bg-surface/10 backdrop-blur-md rounded-lg p-6 border border-white/15 space-y-4">
              <span className="text-xs font-bold text-gold uppercase tracking-wider block">
                Ringkasan Ekosistem EXIT
              </span>
              <div className="space-y-3 text-xs">
                <div className="p-3 bg-white/5 rounded border border-white/10 flex justify-between items-center">
                  <span className="text-white/70">Instrumen Terintegrasi:</span>
                  <span className="font-bold text-white">P2P & SCF</span>
                </div>
                <div className="p-3 bg-white/5 rounded border border-white/10 flex justify-between items-center">
                  <span className="text-white/70">Standar Pengalihan:</span>
                  <span className="font-bold text-white">Akta Notarisasi</span>
                </div>
                <div className="p-3 bg-white/5 rounded border border-white/10 flex justify-between items-center">
                  <span className="text-white/70">Waktu Proses:</span>
                  <span className="font-bold text-gold">Sesuai Kesepakatan</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Fitur Utama (#fitur) */}
      <section id="fitur" className="py-16 sm:py-20 px-4 sm:px-8 lg:px-12 max-w-content mx-auto w-full space-y-10">
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <span className="text-xs font-bold text-gold uppercase tracking-wider">
            Keunggulan Platform
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-navy">
            Solusi Pengalihan Investasi Modern
          </h2>
          <p className="text-xs sm:text-sm text-ink-muted">
            EXIT dibangun dengan standar tata kelola kepatuhan tinggi untuk melindungi kepentingan kedua belah pihak transaksi.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <Card
                key={idx}
                padding="md"
                className="space-y-3 hover:border-navy/40 hover:shadow-md transition-all"
              >
                <div className="w-10 h-10 rounded-md bg-navy text-gold flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold text-navy">{feat.title}</h3>
                <p className="text-xs text-ink-muted leading-relaxed">
                  {feat.description}
                </p>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Cara Kerja Section (#cara-kerja) */}
      <section id="cara-kerja" className="py-16 sm:py-20 px-4 sm:px-8 lg:px-12 bg-surface border-y border-border">
        <div className="max-w-content mx-auto space-y-12">
          <div className="text-center space-y-2 max-w-xl mx-auto">
            <span className="text-xs font-bold text-gold uppercase tracking-wider">
              Tahapan Transaksi
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-navy">
              Cara Kerja Pengalihan di EXIT
            </h2>
            <p className="text-xs sm:text-sm text-ink-muted">
              Tiga langkah mudah dan transparan untuk mengalihkan atau mengambil alih posisi portofolio.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {steps.map((st) => (
              <div
                key={st.number}
                className="p-6 bg-ivory rounded-lg border border-border space-y-3 relative overflow-hidden"
              >
                <span className="text-3xl font-black text-navy/10 absolute right-4 top-2 pointer-events-none">
                  {st.number}
                </span>
                <span className="w-8 h-8 rounded-full bg-gold text-navy font-bold text-xs flex items-center justify-center">
                  {st.number}
                </span>
                <h3 className="text-sm font-bold text-navy">{st.title}</h3>
                <p className="text-xs text-ink-muted leading-relaxed">
                  {st.description}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center pt-2">
            <Button
              variant="primary"
              size="md"
              iconRight={ArrowRight}
              onClick={() => navigate('/register')}
            >
              Mulai Daftar Sekarang
            </Button>
          </div>
        </div>
      </section>

      {/* Section Mitra (#mitra) */}
      <section id="mitra" className="py-16 sm:py-20 px-4 sm:px-8 lg:px-12 max-w-content mx-auto w-full space-y-8">
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <span className="text-xs font-bold text-gold uppercase tracking-wider">
            Mitra Penyelenggara
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-navy">
            Didukung Ekosistem Penyelenggara Resmi
          </h2>
          <p className="text-xs sm:text-sm text-ink-muted">
            Platform bekerja sama dengan mitra berlisensi resmi di bawah pengawasan regulasi.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {['Mitra A', 'Mitra B', 'Mitra C', 'Mitra D'].map((partner, idx) => (
            <div
              key={idx}
              className="p-4 bg-surface rounded-md border border-border text-center space-y-1 shadow-xs"
            >
              <span className="text-xs font-bold text-navy block">{partner}</span>
              <span className="text-[10px] text-ink-muted">Penyelenggara Terdaftar</span>
            </div>
          ))}
        </div>
      </section>

      {/* Section FAQ (#faq) */}
      <section id="faq" className="py-16 sm:py-20 px-4 sm:px-8 lg:px-12 bg-surface border-t border-border">
        <div className="max-w-2xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold text-gold uppercase tracking-wider">
              FAQ
            </span>
            <h2 className="text-2xl font-bold text-navy">
              Pertanyaan yang Sering Diajukan
            </h2>
            <p className="text-xs text-ink-muted">
              Informasi transparan seputar proses likuiditas dan take-over di EXIT.
            </p>
          </div>

          <Accordion
            defaultOpenId="faq-1"
            items={[
              {
                id: 'faq-1',
                title: 'Apa itu EXIT dan bagaimana cara kerjanya?',
                content: 'EXIT adalah platform take-over posisi investasi yang menghubungkan investor yang membutuhkan likuiditas awal dengan investor lain yang ingin mengambil alih posisi investasi berjalan secara sah dan transparan.',
              },
              {
                id: 'faq-2',
                title: 'Bagaimana cara melakukan take-over posisi investasi?',
                content: 'Investor dapat menelusuri katalog Marketplace, memeriksa informasi instrumen, dan mengajukan penawaran. Kesepakatan harga akan ditindaklanjuti dengan pengikatan akta notariil resmi.',
              },
              {
                id: 'faq-3',
                title: 'Apa saja instrumen investasi yang tersedia di EXIT?',
                content: 'EXIT memfasilitasi posisi investasi dari mitra penyelenggara resmi, meliputi instrumen P2P Lending produktif dan surat berharga Securities Crowdfunding (saham dan sukuk).',
              },
            ]}
          />
        </div>
      </section>

      {/* Alur Flow Pengguna EXIT (UF 1 - UF 8) */}
      <UserFlowSection />

      {/* Footer */}
      <footer className="mt-auto py-10 bg-navy text-white text-xs border-t border-white/10 px-4 sm:px-8 lg:px-12">
        <div className="max-w-content mx-auto space-y-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-6 border-b border-white/10">
            <div className="space-y-2">
              <div className="bg-ivory rounded-md px-3 py-1.5 inline-flex items-center">
                <img src="/logo-full.png" alt="EXIT Logo" className="h-7 w-auto" />
              </div>
              <p className="text-white/70 text-[11px] max-w-sm">
                Early Investment Take Over — Your Investment, Your Exit.
              </p>
            </div>

            <div className="flex items-center gap-4 text-xs font-semibold text-white/80">
              <button type="button" onClick={() => scrollToSection('beranda')} className="hover:text-gold">
                Beranda
              </button>
              <button type="button" onClick={() => scrollToSection('fitur')} className="hover:text-gold">
                Fitur
              </button>
              <button type="button" onClick={() => scrollToSection('cara-kerja')} className="hover:text-gold">
                Cara Kerja
              </button>
              <button type="button" onClick={() => scrollToSection('faq')} className="hover:text-gold">
                FAQ
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-white/50">
            <p>EXIT © 2026. Hak Cipta Dilindungi.</p>
            <p className="text-center sm:text-right">
              Platform tidak menjanjikan imbal hasil pasti atau keuntungan bebas risiko. Berinvestasi memiliki risiko.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};
