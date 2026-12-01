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
  Lock,
  Mail,
  Menu,
  X,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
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
  const privasiReveal = useScrollRevealOnce<HTMLElement>(0.12);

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

  const privacyItems: AccordionItem[] = [
    {
      id: 'priv-1',
      title: '1. Pendahuluan',
      content: (
        <div className="space-y-2.5 leading-relaxed">
          <p>
            EXIT (Early Investment Take Over) merupakan platform yang memfasilitasi proses pengalihan posisi investasi antara investor yang ingin mengalihkan kepemilikan investasinya sebelum jatuh tempo dengan investor lain yang berminat mengambil alih posisi tersebut.
          </p>
          <p>
            EXIT berkomitmen untuk menjaga kerahasiaan, keamanan, dan perlindungan data pribadi seluruh pengguna. Kebijakan Privasi ini menjelaskan bagaimana EXIT mengumpulkan, menggunakan, menyimpan, mengelola, dan melindungi informasi pribadi pengguna selama menggunakan layanan platform.
          </p>
          <p>
            Dengan melakukan registrasi dan menggunakan layanan EXIT, pengguna dianggap telah membaca dan memahami ketentuan dalam Kebijakan Privasi ini.
          </p>
        </div>
      ),
    },
    {
      id: 'priv-2',
      title: '2. Informasi yang Dikumpulkan',
      content: (
        <div className="space-y-3 leading-relaxed">
          <p>Dalam menyediakan layanan, EXIT dapat mengumpulkan beberapa jenis informasi berikut:</p>

          <div>
            <p className="font-semibold text-navy">a. Informasi Identitas</p>
            <ul className="list-disc pl-5 mt-1 space-y-0.5">
              <li>Nama lengkap sesuai identitas resmi.</li>
              <li>Nomor Induk Kependudukan (NIK).</li>
              <li>Foto kartu identitas.</li>
              <li>Foto diri untuk keperluan verifikasi identitas.</li>
              <li>Tanggal lahir dan alamat sesuai kebutuhan verifikasi.</li>
            </ul>
          </div>

          <div>
            <p className="font-semibold text-navy">b. Informasi Kontak</p>
            <ul className="list-disc pl-5 mt-1 space-y-0.5">
              <li>Alamat email aktif.</li>
              <li>Nomor telepon yang terdaftar.</li>
              <li>Informasi verifikasi akun.</li>
            </ul>
          </div>

          <div>
            <p className="font-semibold text-navy">c. Informasi Rekening dan Transaksi</p>
            <ul className="list-disc pl-5 mt-1 space-y-0.5">
              <li>Nama pemilik rekening.</li>
              <li>Nomor rekening bank.</li>
              <li>Nama bank.</li>
              <li>Riwayat transaksi yang dilakukan melalui platform.</li>
              <li>Informasi penawaran dan permintaan pengambilalihan posisi investasi.</li>
            </ul>
          </div>

          <div>
            <p className="font-semibold text-navy">d. Informasi Investasi</p>
            <ul className="list-disc pl-5 mt-1 space-y-0.5">
              <li>Jenis instrumen investasi.</li>
              <li>Nilai posisi investasi.</li>
              <li>Sisa jangka waktu investasi.</li>
              <li>Status pembayaran atau pengembalian dana.</li>
              <li>Informasi risiko dan riwayat investasi.</li>
              <li>Dokumen pendukung kepemilikan posisi investasi.</li>
            </ul>
          </div>

          <div>
            <p className="font-semibold text-navy">e. Informasi Aktivitas Pengguna</p>
            <p className="mt-1">
              EXIT dapat mengumpulkan informasi aktivitas pengguna, seperti waktu akses, riwayat penggunaan fitur, perangkat yang digunakan, serta aktivitas lain yang berkaitan dengan keamanan dan peningkatan layanan.
            </p>
          </div>
        </div>
      ),
    },
    {
      id: 'priv-3',
      title: '3. Tujuan Penggunaan Informasi',
      content: (
        <div className="space-y-2 leading-relaxed">
          <p>Informasi pribadi pengguna dikumpulkan dan digunakan untuk:</p>
          <ol className="list-decimal pl-5 space-y-1">
            <li>Melakukan proses pendaftaran dan verifikasi identitas pengguna.</li>
            <li>Memastikan keabsahan kepemilikan posisi investasi yang ditawarkan.</li>
            <li>Memfasilitasi proses pencarian dan pencocokan antara investor penjual dan investor pembeli.</li>
            <li>Mendukung proses pengajuan, pemeriksaan, negosiasi, dan pengalihan posisi investasi.</li>
            <li>Melakukan penilaian kesesuaian profil risiko investor.</li>
            <li>Menyediakan informasi terkait status penawaran dan permintaan pengambilalihan.</li>
            <li>Mencegah aktivitas penipuan, penyalahgunaan akun, dan transaksi yang mencurigakan.</li>
            <li>Memenuhi kewajiban hukum dan ketentuan regulator yang berlaku.</li>
            <li>Meningkatkan kualitas, keamanan, dan kinerja layanan EXIT.</li>
          </ol>
        </div>
      ),
    },
    {
      id: 'priv-4',
      title: '4. Penggunaan dan Pembagian Informasi',
      content: (
        <div className="space-y-2.5 leading-relaxed">
          <p>
            EXIT menjaga agar informasi pribadi pengguna tidak digunakan atau dibagikan secara sembarangan.
          </p>
          <p>
            Informasi tertentu dapat diberikan kepada pihak yang berkepentingan apabila diperlukan untuk mendukung proses pengalihan posisi investasi, antara lain:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <strong className="text-navy">Investor pembeli:</strong> memperoleh informasi investasi yang relevan untuk mempertimbangkan pengambilalihan posisi, tanpa otomatis mendapatkan seluruh data pribadi investor penjual.
            </li>
            <li>
              <strong className="text-navy">Investor penjual:</strong> memperoleh informasi yang diperlukan untuk mengetahui dan mempertimbangkan calon investor pembeli.
            </li>
            <li>
              <strong className="text-navy">Mitra penyelenggara investasi:</strong> informasi terkait posisi investasi dapat diverifikasi kepada penyelenggara asal, sesuai kewenangan dan persetujuan yang diperlukan.
            </li>
            <li>
              <strong className="text-navy">Penyedia layanan pendukung:</strong> informasi dapat diproses oleh pihak ketiga yang membantu penyediaan layanan, seperti penyedia verifikasi identitas dan keamanan sistem.
            </li>
            <li>
              <strong className="text-navy">Pihak berwenang:</strong> informasi dapat diberikan apabila diwajibkan oleh peraturan perundang-undangan atau permintaan resmi dari otoritas yang berwenang.
            </li>
          </ul>
          <p className="font-semibold text-navy">
            EXIT tidak memperjualbelikan data pribadi pengguna kepada pihak lain.
          </p>
        </div>
      ),
    },
    {
      id: 'priv-5',
      title: '5. Perlindungan dan Keamanan Data',
      content: (
        <div className="space-y-2.5 leading-relaxed">
          <p>
            EXIT menerapkan langkah-langkah pengamanan untuk melindungi informasi pengguna dari akses tanpa izin, kehilangan, perubahan, pengungkapan, maupun penyalahgunaan.
          </p>
          <p>Langkah perlindungan tersebut dapat mencakup:</p>
          <ol className="list-decimal pl-5 space-y-1">
            <li>Pembatasan akses informasi berdasarkan kewenangan masing-masing pihak.</li>
            <li>Pengamanan proses autentikasi dan verifikasi akun.</li>
            <li>Perlindungan data selama proses penyimpanan dan pertukaran informasi.</li>
            <li>Pemantauan aktivitas yang berpotensi mengganggu keamanan sistem.</li>
            <li>Evaluasi dan peningkatan sistem keamanan secara berkala.</li>
          </ol>
          <p>
            Meskipun demikian, tidak ada sistem elektronik yang sepenuhnya bebas dari risiko keamanan. EXIT berupaya melakukan penanganan yang diperlukan apabila terjadi insiden keamanan data sesuai ketentuan yang berlaku.
          </p>
        </div>
      ),
    },
    {
      id: 'priv-6',
      title: '6. Penyimpanan dan Penghapusan Data',
      content: (
        <div className="space-y-2 leading-relaxed">
          <p>
            Informasi pribadi pengguna disimpan selama diperlukan untuk memenuhi tujuan pengumpulan data, mendukung aktivitas layanan, menyelesaikan proses transaksi, serta memenuhi kewajiban penyimpanan berdasarkan peraturan yang berlaku.
          </p>
          <p>
            Pengguna dapat mengajukan permintaan penghapusan atau penghentian pemrosesan data pribadi melalui saluran komunikasi resmi EXIT.
          </p>
          <p>
            Permintaan tersebut akan ditinjau dengan mempertimbangkan kewajiban hukum, kepentingan penyelesaian transaksi, dan ketentuan penyimpanan dokumen yang berlaku.
          </p>
        </div>
      ),
    },
    {
      id: 'priv-7',
      title: '7. Hak Pengguna atas Data Pribadi',
      content: (
        <div className="space-y-2 leading-relaxed">
          <p>Setiap pengguna memiliki hak untuk:</p>
          <ol className="list-decimal pl-5 space-y-1">
            <li>Memperoleh informasi mengenai pemrosesan data pribadinya.</li>
            <li>Mengakses dan mendapatkan salinan data pribadi sesuai ketentuan.</li>
            <li>Memperbaiki atau memperbarui informasi yang tidak akurat.</li>
            <li>Meminta penghentian pemrosesan data dalam kondisi yang diperbolehkan.</li>
            <li>Meminta penghapusan atau pemusnahan data sesuai ketentuan hukum.</li>
            <li>Menarik persetujuan atas pemrosesan data yang didasarkan pada persetujuan.</li>
            <li>Mengajukan keberatan terhadap pemrosesan data pribadi dalam kondisi yang diperbolehkan.</li>
            <li>Mengajukan pengaduan apabila terdapat dugaan pelanggaran perlindungan data pribadi.</li>
          </ol>
          <p>
            Pelaksanaan hak-hak tersebut tetap memperhatikan kewajiban hukum dan ketentuan yang berlaku.
          </p>
        </div>
      ),
    },
    {
      id: 'priv-8',
      title: '8. Cookies dan Teknologi Pelacakan',
      content: (
        <div className="space-y-2 leading-relaxed">
          <p>
            EXIT dapat menggunakan cookies atau teknologi serupa untuk mendukung fungsi platform, menjaga keamanan sesi pengguna, memahami aktivitas penggunaan, serta meningkatkan pengalaman pengguna.
          </p>
          <p>
            Pengguna dapat mengatur penggunaan cookies melalui pengaturan browser masing-masing. Namun, pembatasan cookies tertentu dapat memengaruhi fungsi layanan.
          </p>
        </div>
      ),
    },
    {
      id: 'priv-9',
      title: '9. Perubahan Kebijakan Privasi',
      content: (
        <div className="space-y-2 leading-relaxed">
          <p>
            EXIT dapat melakukan perubahan atau pembaruan terhadap Kebijakan Privasi ini apabila terdapat penyesuaian layanan, perkembangan teknologi, atau perubahan ketentuan peraturan perundang-undangan.
          </p>
          <p>
            Setiap perubahan material akan diinformasikan melalui platform EXIT atau saluran komunikasi resmi lainnya.
          </p>
          <p>
            Pengguna disarankan untuk membaca Kebijakan Privasi secara berkala agar mengetahui ketentuan terbaru.
          </p>
        </div>
      ),
    },
    {
      id: 'priv-10',
      title: '10. Kontak dan Pengaduan',
      content: (
        <div className="space-y-2.5 leading-relaxed">
          <p>
            Apabila pengguna memiliki pertanyaan, permintaan, atau pengaduan terkait pengelolaan data pribadi, pengguna dapat menghubungi EXIT melalui saluran komunikasi resmi yang tersedia pada platform atau melalui email:{' '}
            <span className="font-semibold text-navy">[EMAIL KONTAK PRIVASI]</span>.
          </p>
          <p>
            EXIT akan meninjau dan menindaklanjuti setiap permintaan sesuai prosedur dan ketentuan yang berlaku.
          </p>
        </div>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-ivory text-ink flex flex-col font-sans overflow-x-hidden">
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

      {/* 1. Informasi Dasar (#informasi-dasar) - Hero dengan Efek Stagger, Shimmer, dan 3D */}
      <section
        id="informasi-dasar"
        ref={heroSectionRef}
        onMouseMove={handleHeroMouseMove}
        onMouseLeave={handleHeroMouseLeave}
        className="relative bg-navy text-white overflow-hidden py-14 sm:py-20 lg:py-24 px-4 sm:px-8 lg:px-12"
      >
        {/* Sweep Gold SVG Kurva Halus dengan Drift Perlahan */}
        <div
          className="absolute inset-0 pointer-events-none opacity-70 landing-svg-drift"
          aria-hidden="true"
          style={
            !isMobile && !prefersReducedMotion
              ? {
                transform: `translate3d(${(pointerOffset.x * -8).toFixed(1)}px, ${(
                  pointerOffset.y * -6
                ).toFixed(1)}px, 0)`,
                transition: 'transform 300ms ease-out',
              }
              : undefined
          }
        >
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
              strokeOpacity="0.55"
            />
            <path
              d="M-50 400 C 350 200, 650 600, 1350 250"
              className="stroke-gold"
              strokeWidth="1.5"
              strokeOpacity="0.28"
            />
            <circle
              cx="1000"
              cy="250"
              r="220"
              className="stroke-gold"
              strokeWidth="1"
              strokeOpacity="0.18"
            />
          </svg>
        </div>

        {/* Partikel Emas Halus Melayang (Hanya Desktop/Tablet) */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <span
            className="landing-particle w-1.5 h-1.5"
            style={{ top: '18%', left: '12%', animationDelay: '0s' }}
          />
          <span
            className="landing-particle w-2 h-2"
            style={{ top: '72%', left: '24%', animationDelay: '1.8s' }}
          />
          <span
            className="landing-particle w-1.5 h-1.5"
            style={{ top: '26%', left: '54%', animationDelay: '0.9s' }}
          />
          <span
            className="landing-particle w-2 h-2"
            style={{ top: '80%', left: '62%', animationDelay: '2.6s' }}
          />
          <span
            className="landing-particle w-1.5 h-1.5"
            style={{ top: '16%', right: '14%', animationDelay: '1.2s' }}
          />
        </div>

        <div className="relative z-10 max-w-content mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Kolom Teks Kiri */}
          <div className="lg:col-span-7 space-y-5">
            <div className="landing-hero-enter landing-hero-delay-1 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-gold text-xs font-semibold border border-white/15">
              <span className="w-2 h-2 rounded-full bg-gold flex-shrink-0" />
              <span>EXIT — Early Investment Take Over</span>
            </div>

            <h1 className="landing-hero-enter landing-hero-delay-2 text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
              Wujudkan Likuiditas Investasi yang{' '}
              <span className="landing-gold-shimmer inline-block">
                Lebih Fleksibel
              </span>
            </h1>

            <div className="landing-hero-enter landing-hero-delay-3 space-y-3 text-sm sm:text-base text-white/85 max-w-2xl leading-relaxed font-normal">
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

            <div className="landing-hero-enter landing-hero-delay-5 flex flex-wrap items-center gap-3 pt-2">
              <Button
                variant="primary"
                size="lg"
                iconRight={ArrowRight}
                className="group transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(212,166,87,0.38)] [&_svg]:transition-transform [&_svg]:duration-300 hover:[&_svg]:translate-x-1"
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

          {/* Kolom Kanan: Scene 3D Interaktif + Kartu Ringkasan Ekosistem EXIT */}
          <div className="lg:col-span-5 relative flex items-center justify-center py-4 lg:py-8">
            {/* Three.js Canvas Prosedural Transparan di Belakang/Sekitar Kartu */}
            <div className="absolute -inset-4 sm:-inset-8 lg:-inset-10 z-0 pointer-events-none">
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

            {/* Kartu Ringkasan Ekosistem EXIT dengan CSS 3D Tilt + Float */}
            <div className="relative z-10 w-full max-w-md lg:max-w-none">
              <TiltCard
                maxTilt={6}
                translateZ={16}
                glareOpacity={0.18}
                disableDepthLift
                className="rounded-lg"
              >
                <div className="landing-hero-float bg-navy/75 backdrop-blur-md rounded-lg p-5 sm:p-6 border border-gold/30 space-y-4">
                  <span className="text-xs font-bold text-gold uppercase tracking-wider block">
                    Ringkasan Ekosistem EXIT
                  </span>
                  <div className="space-y-3 text-xs">
                    <div className="landing-hero-enter landing-hero-delay-2 p-3 bg-white/5 rounded border border-white/10 flex justify-between items-center gap-2">
                      <span className="text-white/75">Instrumen Tersedia:</span>
                      <span className="font-bold text-white text-right">
                        P2P Lending & SCF
                      </span>
                    </div>
                    <div className="landing-hero-enter landing-hero-delay-3 p-3 bg-white/5 rounded border border-white/10 flex justify-between items-center gap-2">
                      <span className="text-white/75">Mekanisme Utama:</span>
                      <span className="font-bold text-white text-right">
                        Take-Over Posisi
                      </span>
                    </div>
                    <div className="landing-hero-enter landing-hero-delay-4 p-3 bg-white/5 rounded border border-white/10 flex justify-between items-center gap-2">
                      <span className="text-white/75">Tata Kelola Proses:</span>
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
          className="absolute bottom-0 left-0 right-0 pointer-events-none overflow-hidden leading-none"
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
        className="relative py-16 sm:py-20 px-4 sm:px-8 lg:px-12 bg-surface"
      >
        <div
          className={`max-w-content mx-auto space-y-10 landing-reveal ${caraKerjaReveal.isVisible ? 'is-visible' : ''
            }`}
        >
          <div className="text-center space-y-2.5 max-w-2xl mx-auto">
            <span className="inline-block px-3 py-1 rounded-full bg-navy text-gold text-xs font-semibold">
              Cara Kerja
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-navy">
              Bagaimana EXIT Bekerja?
            </h2>
            <p className="text-xs sm:text-sm text-ink-muted">
              Lima tahapan terstruktur untuk menghubungkan investor penjual, calon investor pengambil alih, dan platform mitra.
            </p>
          </div>

          <div className="relative">
            {/* Garis Penghubung Antar Langkah saat Masuk Layar */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-10 left-8 right-8 h-0.5 bg-gradient-to-r from-gold/25 via-gold to-gold/25 landing-connector-line pointer-events-none"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 relative z-10">
              {steps.map((st, idx) => (
                <div
                  key={st.number}
                  className={`landing-reveal h-full ${caraKerjaReveal.isVisible ? 'is-visible' : ''
                    }`}
                  style={{ transitionDelay: `${idx * 100}ms` }}
                >
                  <TiltCard className="h-full rounded-lg bg-ivory border border-border">
                    <div className="p-6 space-y-3 relative overflow-hidden h-full">
                      <span className="text-3xl font-bold text-navy/10 absolute right-4 top-3 pointer-events-none">
                        <CountUpNumber target={idx + 1} padZero={2} />
                      </span>
                      <span className="landing-card-icon w-8 h-8 rounded-full bg-gold text-navy font-bold text-xs flex items-center justify-center shadow-sm">
                        <CountUpNumber target={idx + 1} padZero={2} />
                      </span>
                      <h3 className="text-sm sm:text-base font-bold text-navy leading-snug">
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
        className="h-8 bg-gradient-to-b from-surface to-ivory pointer-events-none"
        aria-hidden="true"
      />

      {/* 3. Fitur Utama (#fitur) */}
      <section
        id="fitur"
        ref={fiturReveal.ref}
        className="py-12 sm:py-16 px-4 sm:px-8 lg:px-12 max-w-content mx-auto w-full"
      >
        <div
          className={`space-y-10 landing-reveal ${fiturReveal.isVisible ? 'is-visible' : ''
            }`}
        >
          <div className="text-center space-y-2.5 max-w-2xl mx-auto">
            <span className="inline-block px-3 py-1 rounded-full bg-navy text-gold text-xs font-semibold">
              Fitur Utama
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-navy">
              Fitur yang Mendukung Keputusan Investor
            </h2>
            <p className="text-xs sm:text-sm text-ink-muted">
              Dirancang untuk menghadirkan transparansi informasi, pencocokan profil risiko, serta pemantauan proses pengalihan.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <div
                  key={idx}
                  className={`landing-reveal h-full ${fiturReveal.isVisible ? 'is-visible' : ''
                    }`}
                  style={{ transitionDelay: `${idx * 90}ms` }}
                >
                  <TiltCard className="h-full rounded-lg bg-surface border border-border">
                    <div className="p-5 sm:p-6 space-y-3 h-full">
                      <div className="flex items-center justify-between gap-2">
                        <div className="landing-card-icon w-10 h-10 rounded-md bg-navy text-gold flex items-center justify-center flex-shrink-0">
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="text-xs font-semibold text-ink-muted">
                          <CountUpNumber target={idx + 1} padZero={2} />
                        </span>
                      </div>
                      <h3 className="text-sm sm:text-base font-bold text-navy leading-snug">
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
        className="h-8 bg-gradient-to-b from-ivory to-surface pointer-events-none"
        aria-hidden="true"
      />

      {/* 4. FAQ (#faq) */}
      <section
        id="faq"
        ref={faqReveal.ref}
        className="py-12 sm:py-16 px-4 sm:px-8 lg:px-12 bg-surface"
      >
        <div
          className={`max-w-3xl mx-auto space-y-8 landing-reveal ${faqReveal.isVisible ? 'is-visible' : ''
            }`}
        >
          <div className="text-center space-y-2.5">
            <span className="inline-block px-3 py-1 rounded-full bg-navy text-gold text-xs font-semibold">
              FAQ
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-navy">
              Pertanyaan yang Sering Diajukan
            </h2>
            <p className="text-xs sm:text-sm text-ink-muted">
              Informasi transparan seputar peran perantara, kelayakan pengalihan, risiko, dan penyelesaian di EXIT.
            </p>
          </div>

          <LandingAccordion defaultOpenId="faq-1" items={faqItems} />
        </div>
      </section>

      {/* Pembatas Gradient Lembut FAQ -> About Us */}
      <div
        className="h-8 bg-gradient-to-b from-surface to-ivory pointer-events-none"
        aria-hidden="true"
      />

      {/* 5. About Us (#about-us) */}
      <section
        id="about-us"
        ref={aboutReveal.ref}
        className="py-12 sm:py-16 px-4 sm:px-8 lg:px-12 bg-ivory"
      >
        <div
          className={`max-w-content mx-auto space-y-10 landing-reveal ${aboutReveal.isVisible ? 'is-visible' : ''
            }`}
        >
          <div className="text-center space-y-2.5 max-w-2xl mx-auto">
            <span className="inline-block px-3 py-1 rounded-full bg-navy text-gold text-xs font-semibold">
              About Us
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-navy">
              Tentang EXIT & Tim di Baliknya
            </h2>
            <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
              EXIT (Early Investment Take Over) hadir sebagai ekosistem perantara yang membantu investor mengelola kebutuhan likuiditas lebih awal dengan tata kelola informasi yang jelas.
            </p>
          </div>

          {/* Visi & Misi */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div
              className={`landing-reveal ${aboutReveal.isVisible ? 'is-visible' : ''
                }`}
              style={{ transitionDelay: '80ms' }}
            >
              <Card
                variant="navy"
                padding="md"
                className="space-y-2 h-full landing-card-depth"
              >
                <span className="text-xs font-bold text-gold uppercase tracking-wider block">
                  Visi
                </span>
                <h3 className="text-base sm:text-lg font-bold text-white">
                  Likuiditas Investasi yang Terstruktur dan Terbuka
                </h3>
                <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                  Menjadi platform perantara pengalihan posisi investasi yang andal, transparan, dan terintegrasi untuk memperluas akses likuiditas bagi investor P2P Lending dan SCF.
                </p>
              </Card>
            </div>

            <div
              className={`landing-reveal ${aboutReveal.isVisible ? 'is-visible' : ''
                }`}
              style={{ transitionDelay: '180ms' }}
            >
              <Card
                variant="surface"
                padding="md"
                className="space-y-2 h-full landing-card-depth"
              >
                <span className="inline-block px-2.5 py-0.5 rounded bg-navy text-gold text-[11px] font-semibold">
                  Misi
                </span>
                <h3 className="text-base sm:text-lg font-bold text-navy">
                  Standardisasi Informasi & Kepatuhan Mitra
                </h3>
                <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                  Menyajikan informasi posisi investasi secara terstandardisasi, menyediakan mekanisme pemeriksaan kelayakan awal bersama platform mitra, dan mendampingi proses negosiasi hingga penyelesaian secara tertib.
                </p>
              </Card>
            </div>
          </div>

          {/* Daftar Tim EXIT */}
          <div className="space-y-4">
            <h3 className="text-base sm:text-lg font-bold text-navy text-center">
              Tim Pengembang EXIT
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {teamMembers.map((member, idx) => (
                <div
                  key={member.name}
                  className={`landing-reveal h-full ${aboutReveal.isVisible ? 'is-visible' : ''
                    }`}
                  style={{ transitionDelay: `${idx * 90}ms` }}
                >
                  <TiltCard className="h-full rounded-lg bg-surface border border-border">
                    <div className="p-4 flex sm:flex-col items-center sm:text-center gap-3.5 sm:gap-3 h-full">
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

      {/* Pembatas Gradient Lembut About Us -> Kebijakan Privasi */}
      <div
        className="h-8 bg-gradient-to-b from-ivory to-surface pointer-events-none"
        aria-hidden="true"
      />

      {/* 6. Kebijakan Privasi (#kebijakan-privasi) */}
      <section
        id="kebijakan-privasi"
        ref={privasiReveal.ref}
        className="py-12 sm:py-16 px-4 sm:px-8 lg:px-12 bg-surface"
      >
        <div
          className={`max-w-4xl mx-auto space-y-8 landing-reveal ${privasiReveal.isVisible ? 'is-visible' : ''
            }`}
        >
          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-navy text-gold text-xs font-semibold">
              <Lock className="w-3.5 h-3.5" />
              <span>Kebijakan Privasi</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-navy">
              KEBIJAKAN PRIVASI
            </h2>
            <p className="text-xs sm:text-sm font-semibold text-navy">
              EXIT – EARLY INVESTMENT TAKE OVER ·{' '}
              <span className="italic">Your Investment, Your Exit.</span>
            </p>
            <p className="text-xs font-medium text-ink-muted">
              Tanggal Berlaku: 1 Desember 2026
            </p>
            <p className="text-xs sm:text-sm text-ink-muted max-w-2xl mx-auto leading-relaxed">
              EXIT menghargai privasi dan keamanan data setiap pengguna. Kebijakan Privasi ini menjelaskan bagaimana EXIT mengumpulkan, menggunakan, menyimpan, dan melindungi informasi pribadi pengguna saat mengakses dan menggunakan layanan EXIT.
            </p>
          </div>

          <LandingAccordion defaultOpenId="priv-1" items={privacyItems} />

          {/* Penutup Kebijakan Privasi */}
          <Card variant="ivory" padding="md" className="text-center space-y-2 landing-card-depth">
            <div className="inline-flex items-center justify-center gap-2 text-xs font-semibold text-navy">
              <Mail className="w-4 h-4 text-navy flex-shrink-0" />
              <span>Kontak Privasi Resmi: [EMAIL KONTAK PRIVASI]</span>
            </div>
            <p className="text-xs font-bold text-navy">
              EXIT – EARLY INVESTMENT TAKE OVER
            </p>
            <p className="text-xs italic text-ink-muted">
              Your Investment, Your Exit.
            </p>
            <p className="text-xs text-ink-muted max-w-xl mx-auto leading-relaxed">
              Kami berkomitmen untuk menjaga kepercayaan pengguna melalui pengelolaan informasi yang transparan, bertanggung jawab, dan aman.
            </p>
          </Card>
        </div>
      </section>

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
