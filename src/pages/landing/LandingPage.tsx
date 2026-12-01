import React, { Suspense, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  FileSpreadsheet,
  SlidersHorizontal,
  Eye,
  Activity,
  CheckCircle2,
  Users,
  Menu,
  X,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { AccordionItem } from '@/components/ui/Accordion';
import '@/components/landing/landingAnimations.css';
import {
  useActiveSectionAndScroll,
  useElementInViewport,
  useIsMobileViewport,
  usePrefersReducedMotion,
  useScrollRevealOnce,
} from '@/components/landing/useLandingScroll';
import { LandingAccordion } from '@/components/landing/LandingAccordion';
import { CountUpNumber } from '@/components/landing/CountUpNumber';
import { TiltCard } from '@/components/landing/TiltCard';
import { SectionBackground } from '@/components/landing/SectionBackground';
import { PrivacyPolicySection } from '@/components/landing/PrivacyPolicySection';
import { Hero3DErrorBoundary } from '@/components/landing/Hero3DErrorBoundary';

const Hero3D = React.lazy(() => import('@/components/landing/Hero3D'));

export const LandingPage: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [pointerOffset, setPointerOffset] = useState({ x: 0, y: 0 });
  const navigate = useNavigate();

  const heroSectionRef = useRef<HTMLElement | null>(null);
  const isHeroVisible = useElementInViewport(heroSectionRef);
  const isMobile = useIsMobileViewport(768);
  const prefersReducedMotion = usePrefersReducedMotion();

  const navLinks = useMemo(
    () => [
      { id: 'informasi-dasar', label: 'Beranda' },
      { id: 'cara-kerja', label: 'Cara Kerja' },
      { id: 'fitur', label: 'Fitur' },
      { id: 'faq', label: 'FAQ' },
      { id: 'about-us', label: 'About Us' },
      { id: 'kebijakan-privasi', label: 'Kebijakan Privasi' },
    ],
    []
  );

  const sectionIds = useMemo(() => navLinks.map((n) => n.id), [navLinks]);
  const { isScrolled, activeSection, scrollProgress } =
    useActiveSectionAndScroll(sectionIds);

  const caraKerjaReveal = useScrollRevealOnce<HTMLElement>(0.12);
  const fiturReveal = useScrollRevealOnce<HTMLElement>(0.12);
  const faqReveal = useScrollRevealOnce<HTMLElement>(0.12);
  const aboutReveal = useScrollRevealOnce<HTMLElement>(0.12);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    }
  };

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (isMobile || prefersReducedMotion || !heroSectionRef.current) return;
    const rect = heroSectionRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setPointerOffset({
      x: Math.max(-1, Math.min(1, x)),
      y: Math.max(-1, Math.min(1, y)),
    });
  };

  const handleHeroMouseLeave = () => {
    setPointerOffset({ x: 0, y: 0 });
  };

  const steps = [
    {
      number: '01',
      title: 'Hubungkan Posisi Investasi',
      description:
        'Investor menghubungkan akun atau menyampaikan informasi posisi investasi dari platform mitra yang telah bekerja sama dengan EXIT.',
    },
    {
      number: '02',
      title: 'Verifikasi dan Publikasikan Penawaran',
      description:
        'Informasi kepemilikan dan kelayakan pengalihan posisi diperiksa sebelum penawaran ditampilkan di marketplace EXIT.',
    },
    {
      number: '03',
      title: 'Temukan Investor yang Sesuai',
      description:
        'Calon investor dapat mengeksplorasi penawaran yang tersedia berdasarkan instrumen, nilai posisi, sisa tenor, dan informasi terkait.',
    },
    {
      number: '04',
      title: 'Negosiasi dan Kesepakatan',
      description:
        'Penjual dan calon pembeli dapat melakukan negosiasi hingga mencapai kesepakatan mengenai pengalihan posisi investasi.',
    },
    {
      number: '05',
      title: 'Konfirmasi Pengalihan',
      description:
        'Permintaan pengalihan diteruskan kepada platform mitra untuk diproses sesuai ketentuan dan mekanisme yang berlaku. Transaksi dinyatakan selesai setelah pengalihan dikonfirmasi.',
    },
  ];

  const features = [
    {
      icon: FileSpreadsheet,
      title: 'Profil Posisi Investasi Terstandardisasi',
      description:
        'Menyajikan informasi posisi investasi secara terstruktur, mulai dari nilai investasi, sisa tenor, potensi imbal hasil, biaya pengalihan, status pembayaran, hingga risiko yang relevan untuk P2P Lending dan SCF.',
    },
    {
      icon: CheckCircle2,
      title: 'Exit Feasibility Indicator',
      description:
        'Membantu investor mengetahui kelayakan awal pengalihan posisi melalui pemeriksaan kepemilikan, dokumen, dan persyaratan pengalihan.',
    },
    {
      icon: Users,
      title: 'Investor Matching & Penawaran',
      description:
        'Mempertemukan investor penjual dan calon pengambil alih berdasarkan instrumen, nilai transaksi, sisa tenor, kisaran harga, dan profil risiko.',
    },
    {
      icon: Eye,
      title: 'Transparansi Informasi & Risiko',
      description:
        'Menyediakan informasi riwayat pembayaran, kewajiban, biaya transaksi, potensi imbal hasil, dan risiko agar investor dapat mengambil keputusan secara lebih terinformasi.',
    },
    {
      icon: Activity,
      title: 'Pelacakan Status Pengalihan',
      description:
        'Memungkinkan investor memantau perkembangan proses, mulai dari pengajuan, verifikasi, penawaran, pencarian pembeli, hingga penyelesaian pengalihan.',
    },
    {
      icon: SlidersHorizontal,
      title: 'Fleksibilitas Penawaran & Pengelolaan Posisi',
      description:
        'Memberikan fleksibilitas dalam menentukan harga dan persyaratan penawaran sesuai karakteristik instrumen serta ketentuan pengalihan yang berlaku.',
    },
  ];

  const faqItems: AccordionItem[] = [
    {
      id: 'faq-1',
      title: '1. Apa itu EXIT?',
      content:
        'EXIT merupakan platform perantara yang membantu investor mengalihkan posisi investasi P2P Lending dan Securities Crowdfunding (SCF) kepada investor lain sesuai ketentuan yang berlaku.',
    },
    {
      id: 'faq-2',
      title: '2. Bagaimana cara kerja EXIT?',
      content:
        'Investor mengajukan posisi investasi yang ingin dialihkan. Setelah melalui pemeriksaan awal, posisi dapat ditampilkan di marketplace agar calon investor lain dapat melihat dan mengajukan penawaran.',
    },
    {
      id: 'faq-3',
      title: '3. Apakah EXIT merupakan penyedia investasi?',
      content:
        'Bukan. EXIT berperan sebagai platform perantara. Investasi tetap berasal dari mitra penyedia P2P Lending atau SCF.',
    },
    {
      id: 'faq-4',
      title: '4. Apakah semua posisi investasi bisa dialihkan?',
      content:
        'Tidak selalu. Pengalihan bergantung pada kelayakan posisi, persyaratan dokumen, serta kebijakan dan mekanisme dari platform mitra.',
    },
    {
      id: 'faq-5',
      title: '5. Apakah EXIT menjamin posisi investasi saya akan terjual?',
      content:
        'Tidak. EXIT membantu mempertemukan investor, tetapi keberhasilan pengalihan bergantung pada ketersediaan calon investor dan persetujuan proses dari mitra terkait.',
    },
    {
      id: 'faq-6',
      title: '6. Bagaimana proses transaksi dinyatakan selesai?',
      content:
        'Transaksi dinyatakan selesai setelah proses pengalihan dan penyelesaian administrasi dikonfirmasi sesuai mekanisme platform mitra.',
    },
    {
      id: 'faq-7',
      title: '7. Apakah pengguna dapat melihat risiko investasi sebelum mengambil alih posisi?',
      content:
        'Ya. Informasi posisi, riwayat pembayaran, sisa tenor, potensi imbal hasil, biaya, dan risiko ditampilkan sebagai bahan pertimbangan sebelum pengguna mengajukan penawaran.',
    },
    {
      id: 'faq-8',
      title: '8. Apakah pengguna dikenakan biaya?',
      content:
        'Biaya dapat berlaku sesuai ketentuan layanan EXIT dan mekanisme pengalihan dari platform mitra. Informasi biaya akan ditampilkan sebelum pengguna melanjutkan transaksi.',
    },
  ];

  const teamMembers = [
    { name: 'Raisa Ramadhani', role: 'Scrum Master', initials: 'RR' },
    { name: 'Nazwa Reviana', role: 'Sistem Analis', initials: 'NR' },
    { name: 'Wiji Sejati', role: 'UI / UX', initials: 'WS' },
    { name: 'Naufal Rafi', role: 'Vibe Coder', initials: 'NR' },
    { name: 'Fikri Fadhilah', role: 'QA / Tester', initials: 'FF' },
  ];

  return (
    <div className="landing-root min-h-screen bg-ivory text-ink flex flex-col font-sans overflow-x-hidden">
      {/* Sticky Top Navbar dengan blur & bayangan saat scroll + garis emas active */}
      <header
        className={`h-topbar sticky top-0 z-40 px-4 sm:px-8 lg:px-12 flex items-center justify-between gap-2 transition-all duration-300 ease-out border-b ${isScrolled
            ? 'bg-surface/90 backdrop-blur-md border-border shadow-md'
            : 'bg-surface border-border'
          }`}
      >
        <div className="flex items-center gap-6 lg:gap-8 min-w-0">
          <Link to="/" className="flex items-center flex-shrink-0">
            <img src="/logo-full.png" alt="EXIT Logo" className="h-7 sm:h-9 w-auto" />
          </Link>

          {/* Desktop Navigation Links (Anchor Scroll + Active Underline) */}
          <nav className="hidden lg:flex items-center gap-5 text-xs font-semibold text-navy whitespace-nowrap">
            {navLinks.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`landing-nav-item transition-colors duration-200 ${isActive ? 'is-active text-navy' : 'text-navy/75 hover:text-navy'
                    }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Right CTA Buttons */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 flex-shrink-0">
          <Button
            variant="outline"
            size="sm"
            className="transition-colors duration-300"
            onClick={() => navigate('/login')}
          >
            Masuk
          </Button>
          <Button
            variant="primary"
            size="sm"
            className="transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_6px_16px_rgba(212,166,87,0.35)]"
            onClick={() => navigate('/register')}
          >
            Daftar
          </Button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-1.5 text-navy hover:bg-ivory rounded transition-colors"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile / Tablet Hamburger Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-surface/95 backdrop-blur-md border-b border-border px-4 py-3 space-y-1 z-30 shadow-md sticky top-[64px]">
          {navLinks.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`w-full text-left py-2 px-3 rounded text-xs font-semibold transition-colors flex items-center justify-between ${isActive
                    ? 'bg-ivory text-navy border-l-2 border-gold'
                    : 'text-navy/80 hover:bg-ivory'
                  }`}
              >
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* 1. Informasi Dasar (#informasi-dasar) - Hero Editorial + Latar Grid/Glow + Scene 3D */}
      <section
        id="informasi-dasar"
        ref={heroSectionRef}
        onMouseMove={handleHeroMouseMove}
        onMouseLeave={handleHeroMouseLeave}
        className="relative bg-navy text-white overflow-hidden py-16 sm:py-24 lg:py-28 px-4 sm:px-8 lg:px-12"
      >
        <SectionBackground
          variant="hero"
          scrollProgress={scrollProgress}
          pointerOffset={pointerOffset}
          isMobile={isMobile}
          prefersReducedMotion={prefersReducedMotion}
        />

        <div className="relative z-10 max-w-content mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Kolom Teks Kiri - Editorial Typography dengan Hierarchy Jelas */}
          <div className="lg:col-span-7 space-y-6">
            <div className="landing-hero-enter landing-hero-delay-1 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-gold text-xs font-semibold tracking-wide border border-gold/25">
              <span className="w-2 h-2 rounded-full bg-gold flex-shrink-0" />
              <span>EXIT — Early Investment Take Over</span>
            </div>

            <h1 className="landing-hero-enter landing-hero-delay-2 text-4xl sm:text-5xl lg:text-[54px] font-bold text-white leading-[1.12] tracking-tight">
              Wujudkan Likuiditas Investasi yang{' '}
              <span className="landing-gold-shimmer inline-block">
                Lebih Fleksibel
              </span>
            </h1>

            <div className="landing-hero-enter landing-hero-delay-3 space-y-3.5 text-sm sm:text-base text-white/85 max-w-2xl leading-relaxed font-normal">
              <p>
                EXIT adalah platform perantara yang mempertemukan investor yang ingin mengalihkan posisi investasinya dengan calon investor yang mencari peluang investasi melalui mekanisme take-over.
              </p>
              <p>
                Melalui satu ekosistem yang terintegrasi dengan platform mitra, EXIT menghadirkan akses terhadap alternatif pengalihan posisi investasi pada instrumen P2P Lending dan Securities Crowdfunding (SCF), dengan proses yang lebih terstruktur, transparan, dan mudah dipantau.
              </p>
            </div>

            <p className="landing-hero-enter landing-hero-delay-4 text-sm sm:text-base font-bold text-gold tracking-wide">
              Your Investment, Your Exit.
            </p>

            <div className="landing-hero-enter landing-hero-delay-5 flex flex-wrap items-center gap-3.5 pt-2">
              <Button
                variant="primary"
                size="lg"
                iconRight={ArrowRight}
                className="group transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(212,166,87,0.42)] [&_svg]:transition-transform [&_svg]:duration-300 hover:[&_svg]:translate-x-1"
                onClick={() => navigate('/register')}
              >
                Daftar
              </Button>

              <Button
                variant="secondary"
                size="lg"
                className="border-white/30 text-white transition-all duration-300 ease-out hover:bg-white/15 hover:border-white/60 hover:text-white"
                onClick={() => navigate('/login')}
              >
                Masuk
              </Button>
            </div>
          </div>

          {/* Kolom Kanan: Three.js Scene + Kartu Ringkasan Ekosistem EXIT (Glassmorphic Subtle, Teks Tajam) */}
          <div className="lg:col-span-5 relative flex items-center justify-center py-8 sm:py-10 px-2 sm:px-6 overflow-hidden rounded-xl">
            {/* Kanvas Three.js terbatasi di kolom kanan tanpa CSS upscale dan di bawah kartu */}
            <div className="absolute inset-0 z-0 pointer-events-none">
              <Hero3DErrorBoundary fallback={null}>
                <Suspense fallback={null}>
                  <Hero3D
                    isHeroVisible={isHeroVisible}
                    isMobile={isMobile}
                    prefersReducedMotion={prefersReducedMotion}
                    scrollProgress={scrollProgress}
                    pointerOffset={pointerOffset}
                  />
                </Suspense>
              </Hero3DErrorBoundary>
            </div>

            {/* Kartu Ringkasan Ekosistem EXIT: Latar Glassmorphic di z-0, Teks Datar Tajam di z-10 */}
            <div className="relative z-10 w-full max-w-md lg:max-w-none">
              <TiltCard
                variant="navy"
                maxTilt={5}
                glareOpacity={0.18}
                surfaceClassName="bg-navy/75 backdrop-blur-[6px] border border-white/15"
              >
                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <span className="text-xs font-bold text-gold uppercase tracking-wider">
                      Ringkasan Ekosistem EXIT
                    </span>
                    <span className="w-2 h-2 rounded-full bg-gold/80" />
                  </div>

                  <div className="space-y-3 text-xs">
                    <div className="landing-hero-enter landing-hero-delay-2 p-3.5 bg-white/[0.06] rounded-md border border-white/10 flex justify-between items-center gap-2">
                      <span className="text-white/80">Instrumen Tersedia:</span>
                      <span className="font-bold text-white text-right">
                        P2P Lending & SCF
                      </span>
                    </div>
                    <div className="landing-hero-enter landing-hero-delay-3 p-3.5 bg-white/[0.06] rounded-md border border-white/10 flex justify-between items-center gap-2">
                      <span className="text-white/80">Mekanisme Utama:</span>
                      <span className="font-bold text-white text-right">
                        Take-Over Posisi
                      </span>
                    </div>
                    <div className="landing-hero-enter landing-hero-delay-4 p-3.5 bg-white/[0.06] rounded-md border border-gold/25 flex justify-between items-center gap-2">
                      <span className="text-white/80">Tata Kelola Proses:</span>
                      <span className="font-bold text-gold text-right">
                        Terstruktur & Terpantau
                      </span>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </div>
          </div>
        </div>

        {/* Pembatas Kurva Halus Hero -> Cara Kerja */}
        <div
          className="absolute bottom-0 left-0 right-0 pointer-events-none overflow-hidden leading-none z-10"
          aria-hidden="true"
        >
          <svg
            className="w-full h-6 sm:h-10 text-surface"
            viewBox="0 0 1440 48"
            preserveAspectRatio="none"
            fill="currentColor"
          >
            <path d="M0,48 L1440,48 L1440,16 C1080,48 360,0 0,32 Z" />
          </svg>
        </div>
      </section>

      {/* 2. Cara Kerja (#cara-kerja) */}
      <section
        id="cara-kerja"
        ref={caraKerjaReveal.ref}
        className="relative py-16 sm:py-24 px-4 sm:px-8 lg:px-12 bg-surface overflow-hidden"
      >
        <SectionBackground
          variant="cara-kerja"
          isMobile={isMobile}
          prefersReducedMotion={prefersReducedMotion}
        />

        <div
          className={`relative z-10 max-w-content mx-auto space-y-12 landing-reveal ${caraKerjaReveal.isVisible ? 'is-visible' : ''
            }`}
        >
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="inline-block px-3 py-1 rounded-full bg-navy text-gold text-xs font-semibold tracking-wide">
              Cara Kerja
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy tracking-tight">
              Bagaimana EXIT Bekerja?
            </h2>
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              Lima tahapan terstruktur untuk menghubungkan investor penjual, calon investor pengambil alih, dan platform mitra.
            </p>
          </div>

          <div className="relative">
            {/* Garis Penghubung Antar Langkah saat Masuk Layar */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-10 left-8 right-8 h-0.5 bg-gradient-to-r from-gold/25 via-gold to-gold/25 landing-connector-line pointer-events-none"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
              {steps.map((st, idx) => (
                <div
                  key={st.number}
                  className={`landing-reveal h-full ${caraKerjaReveal.isVisible ? 'is-visible' : ''
                    }`}
                  style={{ transitionDelay: `${idx * 95}ms` }}
                >
                  <TiltCard
                    maxTilt={5}
                    surfaceClassName="bg-ivory/90 backdrop-blur-[4px] border border-gold/25"
                    className="h-full"
                  >
                    <div className="p-6 space-y-3.5 relative overflow-hidden h-full">
                      <span className="text-3xl font-bold text-navy/10 absolute right-5 top-3.5 pointer-events-none">
                        <CountUpNumber target={idx + 1} padZero={2} />
                      </span>
                      <span className="landing-step-badge landing-card-icon w-9 h-9 rounded-full bg-gold text-navy font-bold text-xs flex items-center justify-center">
                        <CountUpNumber target={idx + 1} padZero={2} />
                      </span>
                      <h3 className="text-base font-bold text-navy leading-snug">
                        {st.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                        {st.description}
                      </p>
                    </div>
                  </TiltCard>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pembatas Gradient Lembut Cara Kerja -> Fitur */}
      <div
        className="h-10 bg-gradient-to-b from-surface to-ivory pointer-events-none"
        aria-hidden="true"
      />

      {/* 3. Fitur Utama (#fitur) */}
      <section
        id="fitur"
        ref={fiturReveal.ref}
        className="relative py-14 sm:py-20 px-4 sm:px-8 lg:px-12 bg-ivory overflow-hidden"
      >
        <SectionBackground
          variant="fitur"
          isMobile={isMobile}
          prefersReducedMotion={prefersReducedMotion}
        />

        <div
          className={`relative z-10 max-w-content mx-auto w-full space-y-12 landing-reveal ${fiturReveal.isVisible ? 'is-visible' : ''
            }`}
        >
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="inline-block px-3 py-1 rounded-full bg-navy text-gold text-xs font-semibold tracking-wide">
              Fitur Utama
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy tracking-tight">
              Fitur yang Mendukung Keputusan Investor
            </h2>
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              Dirancang untuk menghadirkan transparansi informasi, pencocokan profil risiko, serta pemantauan proses pengalihan.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <div
                  key={idx}
                  className={`landing-reveal h-full ${fiturReveal.isVisible ? 'is-visible' : ''
                    }`}
                  style={{ transitionDelay: `${idx * 90}ms` }}
                >
                  <TiltCard
                    maxTilt={5}
                    glareOpacity={0.18}
                    surfaceClassName="bg-surface/85 backdrop-blur-[4px] border border-gold/25"
                    className="h-full"
                  >
                    <div className="p-6 space-y-3.5 h-full">
                      <div className="flex items-center justify-between gap-2">
                        <div className="landing-card-icon w-10 h-10 rounded-md bg-navy text-gold flex items-center justify-center flex-shrink-0">
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="text-xs font-semibold text-ink-muted">
                          <CountUpNumber target={idx + 1} padZero={2} />
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-navy leading-snug">
                        {feat.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                        {feat.description}
                      </p>
                    </div>
                  </TiltCard>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pembatas Gradient Lembut Fitur -> FAQ */}
      <div
        className="h-10 bg-gradient-to-b from-ivory to-surface pointer-events-none"
        aria-hidden="true"
      />

      {/* 4. FAQ (#faq) */}
      <section
        id="faq"
        ref={faqReveal.ref}
        className="relative py-16 sm:py-24 px-4 sm:px-8 lg:px-12 bg-surface overflow-hidden"
      >
        <SectionBackground
          variant="faq"
          isMobile={isMobile}
          prefersReducedMotion={prefersReducedMotion}
        />

        <div
          className={`relative z-10 max-w-3xl mx-auto space-y-10 landing-reveal ${faqReveal.isVisible ? 'is-visible' : ''
            }`}
        >
          <div className="text-center space-y-3">
            <span className="inline-block px-3 py-1 rounded-full bg-navy text-gold text-xs font-semibold tracking-wide">
              FAQ
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy tracking-tight">
              Pertanyaan yang Sering Diajukan
            </h2>
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              Informasi transparan seputar peran perantara, kelayakan pengalihan, risiko, dan penyelesaian di EXIT.
            </p>
          </div>

          <LandingAccordion defaultOpenId="faq-1" items={faqItems} />
        </div>
      </section>

      {/* Pembatas Gradient Lembut FAQ -> About Us */}
      <div
        className="h-10 bg-gradient-to-b from-surface to-ivory pointer-events-none"
        aria-hidden="true"
      />

      {/* 5. About Us (#about-us) */}
      <section
        id="about-us"
        ref={aboutReveal.ref}
        className="relative py-16 sm:py-24 px-4 sm:px-8 lg:px-12 bg-ivory overflow-hidden"
      >
        <SectionBackground
          variant="about-us"
          scrollProgress={scrollProgress}
          isMobile={isMobile}
          prefersReducedMotion={prefersReducedMotion}
        />

        <div
          className={`relative z-10 max-w-content mx-auto space-y-12 landing-reveal ${aboutReveal.isVisible ? 'is-visible' : ''
            }`}
        >
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="inline-block px-3 py-1 rounded-full bg-navy text-gold text-xs font-semibold tracking-wide">
              About Us
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy tracking-tight">
              Tentang EXIT & Tim di Baliknya
            </h2>
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              EXIT (Early Investment Take Over) hadir sebagai ekosistem perantara yang membantu investor mengelola kebutuhan likuiditas lebih awal dengan tata kelola informasi yang jelas.
            </p>
          </div>

          {/* Visi & Misi */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div
              className={`landing-reveal h-full ${aboutReveal.isVisible ? 'is-visible' : ''
                }`}
              style={{ transitionDelay: '80ms' }}
            >
              <TiltCard
                variant="navy"
                maxTilt={4}
                glareOpacity={0.14}
                surfaceClassName="bg-navy border border-gold/25"
                className="h-full"
              >
                <div className="p-6 space-y-2.5 h-full">
                  <span className="text-xs font-bold text-gold uppercase tracking-wider block">
                    Visi
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
                    Likuiditas Investasi yang Terstruktur dan Terbuka
                  </h3>
                  <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                    Menjadi platform perantara pengalihan posisi investasi yang andal, transparan, dan terintegrasi untuk memperluas akses likuiditas bagi investor P2P Lending dan SCF.
                  </p>
                </div>
              </TiltCard>
            </div>

            <div
              className={`landing-reveal h-full ${aboutReveal.isVisible ? 'is-visible' : ''
                }`}
              style={{ transitionDelay: '180ms' }}
            >
              <TiltCard
                maxTilt={4}
                glareOpacity={0.14}
                surfaceClassName="bg-surface/90 backdrop-blur-[4px] border border-gold/25"
                className="h-full"
              >
                <div className="p-6 space-y-2.5 h-full">
                  <span className="inline-block px-2.5 py-0.5 rounded bg-navy text-gold text-[11px] font-semibold">
                    Misi
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold text-navy leading-snug">
                    Standardisasi Informasi & Kepatuhan Mitra
                  </h3>
                  <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                    Menyajikan informasi posisi investasi secara terstandardisasi, menyediakan mekanisme pemeriksaan kelayakan awal bersama platform mitra, dan mendampingi proses negosiasi hingga penyelesaian secara tertib.
                  </p>
                </div>
              </TiltCard>
            </div>
          </div>

          {/* Daftar Tim EXIT */}
          <div className="space-y-5">
            <h3 className="text-lg font-bold text-navy text-center">
              Tim Pengembang EXIT
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {teamMembers.map((member, idx) => (
                <div
                  key={member.name}
                  className={`landing-reveal h-full ${aboutReveal.isVisible ? 'is-visible' : ''
                    }`}
                  style={{ transitionDelay: `${idx * 85}ms` }}
                >
                  <TiltCard
                    maxTilt={5}
                    surfaceClassName="bg-surface/90 backdrop-blur-[4px] border border-gold/25"
                    className="h-full"
                  >
                    <div className="p-4 sm:p-5 flex sm:flex-col items-center sm:text-center gap-3.5 sm:gap-3 h-full">
                      <div className="landing-card-icon w-11 h-11 rounded-full bg-navy text-gold font-bold text-sm flex items-center justify-center flex-shrink-0 border border-gold/40">
                        {member.initials}
                      </div>
                      <div className="space-y-1 min-w-0">
                        <p className="text-sm font-bold text-navy leading-snug">
                          {member.name}
                        </p>
                        <span className="inline-block px-2.5 py-0.5 rounded-md bg-gold/20 text-navy text-[11px] font-semibold border border-gold/40">
                          {member.role}
                        </span>
                      </div>
                    </div>
                  </TiltCard>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Golden Flow Pembatas Lembut About Us -> Kebijakan Privasi */}
      <div
        className="h-10 bg-gradient-to-b from-ivory to-surface pointer-events-none"
        aria-hidden="true"
      />

      {/* 6. Kebijakan Privasi (#kebijakan-privasi) - Desain Editorial Sticky TOC + Open Cards */}
      <PrivacyPolicySection />

      {/* Footer */}
      <footer className="mt-auto py-10 bg-navy text-white text-xs border-t border-white/10 px-4 sm:px-8 lg:px-12">
        <div className="max-w-content mx-auto space-y-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-6 border-b border-white/10">
            <div className="space-y-2">
              <div className="bg-ivory rounded-md px-3 py-1.5 inline-flex items-center">
                <img src="/logo-full.png" alt="EXIT Logo" className="h-7 w-auto" />
              </div>
              <p className="text-white/70 text-[11px] max-w-sm">
                Early Investment Take Over — Your Investment, Your Exit.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-white/80">
              {navLinks.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className="hover:text-gold transition-colors"
                >
                  {item.label}
                </button>
              ))}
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
