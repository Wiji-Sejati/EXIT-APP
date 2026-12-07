import React, { useCallback, useEffect, useRef, useState } from 'react';
import { CheckCircle2, FileText, ShieldCheck, X } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export type LegalTab = 'terms' | 'privacy';

export interface TermsPrivacyModalProps {
  isOpen: boolean;
  initialTab?: LegalTab;
  onClose: () => void;
  onConfirmRead: () => void;
}

export const TermsPrivacyModal: React.FC<TermsPrivacyModalProps> = ({
  isOpen,
  initialTab = 'terms',
  onClose,
  onConfirmRead,
}) => {
  const [activeTab, setActiveTab] = useState<LegalTab>(initialTab);
  const [readProgress, setReadProgress] = useState(0);
  const [reachedBottom, setReachedBottom] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
      setReadProgress(0);
      setReachedBottom(false);
      setTimeout(() => {
        if (scrollContainerRef.current) {
          scrollContainerRef.current.scrollTop = 0;
          handleScrollCheck();
        }
      }, 30);
    }
  }, [isOpen, initialTab]);

  const handleScrollCheck = useCallback(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const maxScroll = el.scrollHeight - el.clientHeight;
    if (maxScroll <= 8) {
      setReadProgress(100);
      setReachedBottom(true);
      return;
    }
    const percent = Math.min(100, Math.round((el.scrollTop / maxScroll) * 100));
    setReadProgress((prev) => Math.max(prev, percent));
    if (el.scrollTop + el.clientHeight >= el.scrollHeight - 14) {
      setReadProgress(100);
      setReachedBottom(true);
    }
  }, []);

  const handleSwitchTab = (tab: LegalTab) => {
    setActiveTab(tab);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy/60 backdrop-blur-[2px]">
      <div className="bg-surface rounded-lg border border-border shadow-2xl max-w-2xl w-full flex flex-col max-h-[88vh] overflow-hidden">
        {/* Header Modal */}
        <div className="px-5 py-4 border-b border-border flex items-center justify-between gap-3 bg-ivory/60">
          <div className="space-y-0.5">
            <h3 className="text-sm sm:text-base font-bold text-navy">
              Syarat & Ketentuan dan Kebijakan Privasi
            </h3>
            <p className="text-[11px] text-ink-muted">
              Gulir hingga bagian akhir dokumen untuk mengaktifkan persetujuan.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-md text-ink-muted hover:text-navy hover:bg-beige/60 transition-colors"
            aria-label="Tutup Modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 2 Tabs */}
        <div className="px-5 pt-3 border-b border-border flex items-center gap-2 bg-surface">
          <button
            type="button"
            onClick={() => handleSwitchTab('terms')}
            className={`px-3.5 py-2 text-xs font-semibold border-b-2 transition-colors flex items-center gap-1.5 ${
              activeTab === 'terms'
                ? 'border-gold text-navy'
                : 'border-transparent text-ink-muted hover:text-navy'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Syarat & Ketentuan</span>
          </button>
          <button
            type="button"
            onClick={() => handleSwitchTab('privacy')}
            className={`px-3.5 py-2 text-xs font-semibold border-b-2 transition-colors flex items-center gap-1.5 ${
              activeTab === 'privacy'
                ? 'border-gold text-navy'
                : 'border-transparent text-ink-muted hover:text-navy'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Kebijakan Privasi</span>
          </button>
        </div>

        {/* Progress Baca */}
        <div className="px-5 py-2.5 bg-ivory/70 border-b border-border flex items-center justify-between gap-3">
          <div className="flex-1 h-1.5 bg-beige rounded-full overflow-hidden">
            <div
              className="h-full bg-gold transition-all duration-200"
              style={{ width: `${readProgress}%` }}
            />
          </div>
          <span className="text-[11px] font-semibold text-navy whitespace-nowrap">
            Progres baca: {readProgress}%
          </span>
        </div>

        {/* Isi Scrollable */}
        <div
          ref={scrollContainerRef}
          onScroll={handleScrollCheck}
          className="p-5 overflow-y-auto space-y-4 text-xs text-ink-muted leading-relaxed max-h-[48vh]"
        >
          {activeTab === 'terms' ? (
            <>
              <div className="space-y-1.5">
                <h4 className="font-bold text-navy text-sm">
                  1. Ketentuan Layanan Perantara Take Over
                </h4>
                <p>
                  EXIT (Early Investment Take Over) adalah platform perantara yang mempertemukan investor yang ingin mengalihkan posisi investasi P2P Lending maupun Securities Crowdfunding (SCF) sebelum jatuh tempo dengan calon investor pengambil alih melalui mekanisme pengalihan yang terstruktur.
                </p>
                <p>
                  EXIT bukan merupakan lembaga penghimpun dana maupun penerbit efek. Seluruh instrumen dan pengakuan kepemilikan tetap tunduk pada syarat, kebijakan, serta mekanisme verifikasi dari masing-masing platform mitra resmi.
                </p>
              </div>

              <div className="space-y-1.5">
                <h4 className="font-bold text-navy text-sm">
                  2. Kewajiban Verifikasi & Kelayakan Pengalihan
                </h4>
                <p>
                  Pengguna wajib memberikan informasi identitas resmi (KYC), data kontak yang akurat, serta bukti kepemilikan posisi investasi yang sah. Foto KTP dan swafoto digunakan khusus untuk pemeriksaan keabsahan akun pengguna.
                </p>
                <p>
                  Setiap penawaran pengalihan akan diperiksa kelayakannya oleh EXIT dan mitra penyelenggara terkait. Posisi investasi dengan status bermasalah atau kolektibilitas macet (kolek 5) tidak memenuhi syarat untuk disetujui pengalihannya.
                </p>
              </div>

              <div className="space-y-1.5">
                <h4 className="font-bold text-navy text-sm">
                  3. Risiko Investasi & Transparansi
                </h4>
                <p>
                  Pengalihan maupun pengambilalihan posisi investasi mengandung risiko, termasuk risiko keterlambatan pembayaran, penurunan nilai, hingga risiko gagal bayar penerbit/peminjam. EXIT tidak menjanjikan keuntungan pasti atau investasi bebas risiko.
                </p>
                <p>
                  Keputusan negosiasi harga, pengajuan take over, maupun persetujuan transaksi sepenuhnya merupakan keputusan mandiri pengguna setelah mempelajari ringkasan risiko dan dokumen instrumen.
                </p>
              </div>

              <div className="space-y-1.5">
                <h4 className="font-bold text-navy text-sm">
                  4. Penyelesaian Transaksi & Biaya
                </h4>
                <p>
                  Transaksi dinyatakan selesai apabila harga telah disepakati, dokumen pengalihan diverifikasi, serta perubahan kepemilikan dikonfirmasi oleh platform mitra terkait. Biaya administrasi layanan akan ditampilkan secara transparan sebelum transaksi dikonfirmasi.
                </p>
              </div>
            </>
          ) : (
            <>
              <div className="space-y-1.5">
                <h4 className="font-bold text-navy text-sm">
                  1. Data yang Dikumpulkan
                </h4>
                <p>
                  EXIT mengumpulkan informasi identitas (nama lengkap, NIK, tempat & tanggal lahir, pekerjaan, foto KTP, dan verifikasi wajah), informasi kontak (email aktif, nomor telepon), informasi rekening pencairan, serta data posisi investasi dari mitra penyelenggara yang Anda hubungkan.
                </p>
              </div>

              <div className="space-y-1.5">
                <h4 className="font-bold text-navy text-sm">
                  2. Tujuan Penggunaan Informasi
                </h4>
                <p>
                  Informasi digunakan untuk proses pendaftaran dan KYC, memastikan keabsahan kepemilikan posisi investasi, penilaian profil risiko dan Investor Matching, pelaksanaan negosiasi dan settlement pengalihan, pencegahan penyalahgunaan akun, serta pemenuhan kewajiban regulasi yang berlaku.
                </p>
              </div>

              <div className="space-y-1.5">
                <h4 className="font-bold text-navy text-sm">
                  3. Keamanan & Pembagian Data
                </h4>
                <p>
                  EXIT tidak memperjualbelikan data pribadi pengguna kepada pihak mana pun. Informasi hanya dibagikan secara terbatas kepada pihak berkepentingan dalam proses transaksi (seperti platform mitra asal untuk verifikasi pengalihan) dan otoritas berwenang bila diwajibkan hukum.
                </p>
                <p>
                  Kami menerapkan pembatasan akses, pengamanan autentikasi akun, dan evaluasi sistem keamanan secara berkala untuk melindungi data pribadi pengguna.
                </p>
              </div>

              <div className="space-y-1.5">
                <h4 className="font-bold text-navy text-sm">
                  4. Hak Pengguna & Kontak Privasi
                </h4>
                <p>
                  Pengguna berhak mengakses, memperbarui, menarik persetujuan, atau mengajukan permohonan penghapusan data pribadi sesuai ketentuan peraturan perundang-undangan. Untuk pertanyaan atau pengaduan terkait privasi, hubungi kami melalui email:{' '}
                  <span className="font-bold text-navy">[EMAIL KONTAK PRIVASI]</span>.
                </p>
              </div>
            </>
          )}
        </div>

        {/* Footer Modal */}
        <div className="px-5 py-3.5 border-t border-border bg-ivory/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 text-[11px]">
            {reachedBottom ? (
              <span className="inline-flex items-center gap-1 text-status-success font-semibold">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Dokumen selesai dibaca.
              </span>
            ) : (
              <span className="text-ink-muted">
                Silakan gulir ke bawah sampai akhir teks ({readProgress}%).
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 justify-end">
            <Button variant="outline" size="sm" onClick={onClose}>
              Tutup
            </Button>
            <Button
              variant="primary"
              size="sm"
              disabled={!reachedBottom}
              onClick={() => {
                onConfirmRead();
                onClose();
              }}
            >
              Saya telah membaca
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
