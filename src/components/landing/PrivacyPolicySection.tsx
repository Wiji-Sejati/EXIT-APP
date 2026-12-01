import React, { useEffect, useState } from 'react';
import {
  ShieldCheck,
  Database,
  Target,
  Share2,
  Lock,
  Archive,
  UserCheck,
  Cookie,
  RefreshCw,
  Mail,
  CheckCircle2,
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { TiltCard } from './TiltCard';
import { SectionBackground } from './SectionBackground';
import { usePrefersReducedMotion, useScrollRevealOnce } from './useLandingScroll';

interface PolicyPoint {
  id: string;
  number: string;
  title: string;
  icon: React.FC<{ className?: string }>;
  paragraphs: string[];
  bullets?: string[];
}

const POLICY_POINTS: PolicyPoint[] = [
  {
    id: 'priv-1',
    number: '01',
    title: 'Pendahuluan',
    icon: ShieldCheck,
    paragraphs: [
      'EXIT (Early Investment Take Over) memfasilitasi pengalihan posisi investasi sebelum jatuh tempo dan berkomitmen menjaga kerahasiaan, keamanan, serta perlindungan data pribadi seluruh pengguna.',
      'Dengan melakukan registrasi dan menggunakan layanan EXIT, pengguna dianggap telah membaca dan memahami ketentuan pengelolaan data pribadi dalam Kebijakan Privasi ini.',
    ],
  },
  {
    id: 'priv-2',
    number: '02',
    title: 'Informasi yang Dikumpulkan',
    icon: Database,
    paragraphs: [
      'EXIT mengumpulkan informasi yang diperlukan secara proporsional untuk proses verifikasi, pengalihan posisi investasi, dan keamanan layanan.',
    ],
    bullets: [
      'Identitas & Kontak: nama lengkap, NIK, foto KTP, foto verifikasi diri, tanggal lahir, alamat, email aktif, dan no. telepon.',
      'Rekening & Transaksi: nama pemilik, nomor dan nama bank, serta riwayat penawaran dan permintaan take over.',
      'Investasi & Aktivitas: jenis instrumen, nilai posisi, sisa tenor, status pembayaran, dokumen kepemilikan, perangkat, dan log akses.',
    ],
  },
  {
    id: 'priv-3',
    number: '03',
    title: 'Tujuan Penggunaan Informasi',
    icon: Target,
    paragraphs: [
      'Data digunakan untuk pendaftaran, verifikasi identitas (KYC), validasi keabsahan kepemilikan posisi investasi, serta pencocokan profil risiko antara investor penjual dan calon pembeli.',
      'Informasi juga digunakan untuk mendukung negosiasi dan proses pengalihan, mencegah penyalahgunaan akun atau transaksi mencurigakan, serta memenuhi kewajiban hukum dan regulator.',
    ],
  },
  {
    id: 'priv-4',
    number: '04',
    title: 'Penggunaan & Pembagian Informasi',
    icon: Share2,
    paragraphs: [
      'EXIT tidak memperjualbelikan data pribadi pengguna kepada pihak lain. Pembagian informasi dilakukan secara terbatas hanya sesuai kebutuhan transaksi dan peraturan berlaku.',
    ],
    bullets: [
      'Investor pembeli & penjual: hanya memperoleh informasi relevan untuk pertimbangan take over tanpa mengekspos data pribadi secara otomatis.',
      'Mitra penyelenggara, penyedia verifikasi/keamanan sistem, serta otoritas berwenang sesuai kewenangan dan ketentuan hukum.',
    ],
  },
  {
    id: 'priv-5',
    number: '05',
    title: 'Perlindungan & Keamanan Data',
    icon: Lock,
    paragraphs: [
      'EXIT menerapkan pembatasan akses berbasis kewenangan, pengamanan autentikasi dan verifikasi akun, perlindungan data selama penyimpanan dan pertukaran, serta evaluasi keamanan berkala.',
      'Meskipun tidak ada sistem elektronik yang sepenuhnya bebas risiko, EXIT berupaya melakukan langkah penanganan yang diperlukan apabila terjadi insiden keamanan data.',
    ],
  },
  {
    id: 'priv-6',
    number: '06',
    title: 'Penyimpanan & Penghapusan Data',
    icon: Archive,
    paragraphs: [
      'Informasi pribadi disimpan selama diperlukan untuk mendukung layanan, menyelesaikan transaksi, dan memenuhi ketentuan penyimpanan dokumen hukum yang berlaku.',
      'Pengguna dapat mengajukan permohonan penghapusan atau penghentian pemrosesan data melalui saluran resmi EXIT untuk ditinjau sesuai ketentuan penyelesaian transaksi dan regulasi.',
    ],
  },
  {
    id: 'priv-7',
    number: '07',
    title: 'Hak Pengguna atas Data Pribadi',
    icon: UserCheck,
    paragraphs: [
      'Setiap pengguna berhak memperoleh informasi pemrosesan data, mengakses dan memperoleh salinan data, serta memperbarui informasi yang tidak akurat.',
      'Pengguna juga berhak meminta penghentian pemrosesan, penghapusan/pemusnahan data, menarik persetujuan, mengajukan keberatan, atau menyampaikan pengaduan dugaan pelanggaran perlindungan data pribadi sesuai ketentuan hukum.',
    ],
  },
  {
    id: 'priv-8',
    number: '08',
    title: 'Cookies & Teknologi Pelacakan',
    icon: Cookie,
    paragraphs: [
      'EXIT dapat menggunakan cookies atau teknologi serupa untuk mendukung fungsi platform, menjaga keamanan sesi pengguna, memahami pola penggunaan, dan meningkatkan pengalaman layanan.',
      'Pengguna dapat mengatur preferensi cookies melalui pengaturan browser masing-masing, dengan catatan bahwa pembatasan tertentu dapat memengaruhi fungsi layanan.',
    ],
  },
  {
    id: 'priv-9',
    number: '09',
    title: 'Perubahan Kebijakan Privasi',
    icon: RefreshCw,
    paragraphs: [
      'EXIT dapat memperbarui Kebijakan Privasi ini sewaktu-waktu apabila terdapat penyesuaian layanan, perkembangan teknologi, atau perubahan peraturan perundang-undangan.',
      'Setiap perubahan material akan diinformasikan melalui platform atau saluran komunikasi resmi EXIT agar pengguna selalu mengetahui ketentuan terbaru.',
    ],
  },
  {
    id: 'priv-10',
    number: '10',
    title: 'Kontak & Pengaduan',
    icon: Mail,
    paragraphs: [
      'Apabila pengguna memiliki pertanyaan, permintaan terkait hak data pribadi, atau pengaduan mengenai pengelolaan privasi, pengguna dapat menghubungi EXIT melalui saluran komunikasi resmi pada platform atau melalui [EMAIL KONTAK PRIVASI].',
      'EXIT akan meninjau dan menindaklanjuti setiap permintaan maupun pengaduan sesuai prosedur dan ketentuan yang berlaku.',
    ],
  },
];

const COMMITMENTS = [
  'Data Terlindungi & Akses Terbatas',
  'Tidak Dijual ke Pihak Ketiga',
  'Hak Akses & Hapus Data Pribadi',
];

export const PrivacyPolicySection: React.FC = () => {
  const { ref: sectionRef, isVisible } = useScrollRevealOnce<HTMLElement>(0.08);
  const prefersReducedMotion = usePrefersReducedMotion();
  const [activePolicyId, setActivePolicyId] = useState<string>(POLICY_POINTS[0].id);

  useEffect(() => {
    const handlePolicyScroll = () => {
      const offset = 150;
      let current = POLICY_POINTS[0].id;
      for (const point of POLICY_POINTS) {
        const el = document.getElementById(point.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= offset) {
          current = point.id;
        }
      }
      setActivePolicyId(current);
    };

    handlePolicyScroll();
    window.addEventListener('scroll', handlePolicyScroll, { passive: true });
    return () => window.removeEventListener('scroll', handlePolicyScroll);
  }, []);

  const scrollToPoint = (id: string) => {
    setActivePolicyId(id);
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 96;
      window.scrollTo({
        top: y,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    }
  };

  return (
    <section
      id="kebijakan-privasi"
      ref={sectionRef}
      className="relative py-16 sm:py-24 px-4 sm:px-8 lg:px-12 bg-surface overflow-x-clip"
    >
      <SectionBackground
        variant="kebijakan-privasi"
        prefersReducedMotion={prefersReducedMotion}
      />

      <div
        className={`relative z-10 max-w-content mx-auto space-y-10 landing-reveal ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        {/* Header Editorial Kebijakan Privasi */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-navy text-gold text-xs font-semibold">
            <Lock className="w-3.5 h-3.5" />
            <span>Kebijakan Privasi</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-navy tracking-tight">
            KEBIJAKAN PRIVASI
          </h2>
          <p className="text-xs sm:text-sm font-semibold text-navy">
            EXIT – EARLY INVESTMENT TAKE OVER ·{' '}
            <span className="italic">Your Investment, Your Exit.</span>
          </p>
          <p className="text-xs font-medium text-ink-muted">
            Tanggal Berlaku: 1 Desember 2026
          </p>
          <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
            EXIT menghargai privasi dan keamanan data setiap pengguna. Berikut ringkasan terstruktur mengenai bagaimana EXIT mengumpulkan, menggunakan, menyimpan, dan melindungi informasi pribadi Anda.
          </p>
        </div>

        {/* Strip Ringkasan "Komitmen Kami" */}
        <div className="rounded-lg border border-gold/40 bg-ivory/90 px-4 sm:px-6 py-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-card">
          <div className="flex items-center gap-2.5 flex-shrink-0">
            <span className="px-2.5 py-1 rounded-md bg-navy text-gold text-xs font-bold tracking-wide">
              Komitmen Kami
            </span>
            <span className="text-xs text-ink-muted hidden sm:inline">
              Standar pengelolaan data pengguna EXIT:
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            {COMMITMENTS.map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-gold/20 border border-gold/45 text-navy text-xs font-semibold"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-navy flex-shrink-0" />
                <span>{item}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Mobile/Tablet Daftar Isi Chip Horizontal (bisa digeser) */}
        <div className="lg:hidden -mx-1 px-1">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
            {POLICY_POINTS.map((point) => {
              const isActive = activePolicyId === point.id;
              return (
                <button
                  key={point.id}
                  type="button"
                  onClick={() => scrollToPoint(point.id)}
                  className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                    isActive
                      ? 'bg-navy text-gold border-navy'
                      : 'bg-ivory text-navy border-border hover:border-gold/60'
                  }`}
                >
                  {point.number}. {point.title.replace(/^10\.\s*/, '')}
                </button>
              );
            })}
          </div>
        </div>

        {/* Layout 2 Kolom Desktop: Kiri Sticky TOC, Kanan Grid Kartu Terbuka */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Kiri: Table of Contents Sticky */}
          <aside className="hidden lg:block lg:col-span-4 lg:sticky lg:top-24">
            <div className="rounded-lg border border-border bg-ivory/75 p-5 space-y-3 shadow-card">
              <div className="pb-2 border-b border-border flex items-center justify-between">
                <span className="text-xs font-bold text-navy uppercase tracking-wider">
                  Daftar Isi Kebijakan
                </span>
                <span className="text-[11px] font-semibold text-ink-muted">
                  10 Poin
                </span>
              </div>

              <nav className="space-y-1" aria-label="Daftar Isi Kebijakan Privasi">
                {POLICY_POINTS.map((point) => {
                  const isActive = activePolicyId === point.id;
                  return (
                    <button
                      key={point.id}
                      type="button"
                      onClick={() => scrollToPoint(point.id)}
                      className={`w-full text-left px-3 py-2 rounded-md text-xs font-semibold transition-colors flex items-center gap-2.5 border-l-2 ${
                        isActive
                          ? 'border-gold bg-surface text-navy shadow-xs'
                          : 'border-transparent text-ink-muted hover:text-navy hover:bg-surface/60'
                      }`}
                    >
                      <span
                        className={`w-5 h-5 rounded text-[11px] flex items-center justify-center flex-shrink-0 ${
                          isActive
                            ? 'bg-gold text-navy font-bold'
                            : 'bg-navy/10 text-navy'
                        }`}
                      >
                        {point.number}
                      </span>
                      <span className="truncate">
                        {point.title.replace(/^10\.\s*/, '')}
                      </span>
                    </button>
                  );
                })}
              </nav>
            </div>
          </aside>

          {/* Kanan: Grid Kartu Terbuka Tanpa Accordion */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-4">
            {POLICY_POINTS.map((point, idx) => {
              const Icon = point.icon;
              const isActive = activePolicyId === point.id;

              return (
                <div
                  id={point.id}
                  key={point.id}
                  className={`landing-reveal h-full scroll-mt-24 ${
                    isVisible ? 'is-visible' : ''
                  }`}
                  style={{ transitionDelay: `${Math.min(idx, 5) * 75}ms` }}
                >
                  <TiltCard
                    maxTilt={4}
                    glareOpacity={0.12}
                    surfaceClassName={`border transition-colors ${
                      isActive
                        ? 'bg-ivory/95 border-gold/65'
                        : 'bg-ivory/60 border-border'
                    }`}
                    className="h-full"
                  >
                    <div className="p-5 sm:p-6 space-y-3 h-full flex flex-col">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="landing-card-icon w-9 h-9 rounded-md bg-navy text-gold flex items-center justify-center flex-shrink-0">
                            <Icon className="w-4 h-4" />
                          </div>
                          <div>
                            <span className="text-[11px] font-semibold text-ink-muted block">
                              Poin {point.number}
                            </span>
                            <h3 className="text-sm sm:text-base font-bold text-navy leading-snug">
                              {point.title.replace(/^10\.\s*/, '')}
                            </h3>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2 text-xs sm:text-[13px] text-ink-muted leading-relaxed">
                        {point.paragraphs.map((p, pIdx) => (
                          <p key={pIdx}>{p}</p>
                        ))}

                        {point.bullets && (
                          <ul className="space-y-1.5 pt-1 border-t border-border/60">
                            {point.bullets.map((b, bIdx) => (
                              <li key={bIdx} className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-gold mt-1.5 flex-shrink-0" />
                                <span>{b}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  </TiltCard>
                </div>
              );
            })}
          </div>
        </div>

        {/* Kartu Kontak Privasi Resmi di Bagian Bawah */}
        <Card variant="navy" padding="md" className="border-gold/30">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-gold uppercase tracking-wider">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <span>Kontak Privasi & Pengaduan Resmi</span>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-white">
                Hubungi Pengelola Privasi EXIT
              </h3>
              <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                Untuk pertanyaan, permintaan akses, pembaruan, atau penghapusan data pribadi, silakan hubungi saluran komunikasi resmi pada platform atau email:{' '}
                <span className="font-bold text-gold">[EMAIL KONTAK PRIVASI]</span>.
              </p>
            </div>

            <div className="flex flex-col sm:items-end gap-1.5 flex-shrink-0 bg-white/5 border border-white/15 rounded-md px-4 py-3">
              <span className="text-[11px] font-semibold text-white/70">
                Terakhir Diperbarui
              </span>
              <span className="text-xs sm:text-sm font-bold text-gold">
                1 Desember 2026
              </span>
              <span className="text-[11px] text-white/60 italic">
                Your Investment, Your Exit.
              </span>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};
