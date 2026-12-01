export interface FlowBranch {
  id: string;
  label: string;
  badgeText?: string;
  isPrimary?: boolean;
  steps: {
    stepLabel: string;
    title: string;
    description: string;
  }[];
}

export interface FlowStep {
  number: number;
  title: string;
  description?: string;
  subSteps?: string[];
  calloutNote?: string;
  branches?: FlowBranch[];
}

export interface UserFlowItem {
  id: string;
  code: string;
  title: string;
  summary: string;
  layoutType: 'linear' | 'vertical-branch' | 'menu-grid';
  steps: FlowStep[];
  menuItems?: string[];
}

export const USER_FLOW_DATA: UserFlowItem[] = [
  {
    id: 'uf-1',
    code: 'UF 1',
    title: 'Landing Page',
    summary: 'Informasi dasar → Cara kerja → Fitur utama → FAQ → About Us → Kebijakan Privasi.',
    layoutType: 'linear',
    steps: [
      { number: 1, title: 'Informasi dasar' },
      { number: 2, title: 'Cara kerja' },
      { number: 3, title: 'Fitur utama' },
      { number: 4, title: 'FAQ' },
      { number: 5, title: 'About Us' },
      { number: 6, title: 'Kebijakan Privasi' },
    ],
  },
  {
    id: 'uf-2',
    code: 'UF 2',
    title: 'User Authentication',
    summary: 'Akses Landing Page → Pilih Login atau Registrasi (3 tahap untuk pengguna baru atau login langsung).',
    layoutType: 'vertical-branch',
    steps: [
      {
        number: 1,
        title: 'Akses Landing Page',
        description: 'Pengguna membuka halaman utama EXIT.',
      },
      {
        number: 2,
        title: 'Pilih Login atau Registrasi',
        description: 'Alur bercabang berdasarkan status kepemilikan akun pengguna:',
        branches: [
          {
            id: 'uf-2-register',
            label: 'Jika belum punya akun, registrasi 3 tahap',
            badgeText: 'Registrasi 3 Tahap',
            isPrimary: true,
            steps: [
              {
                stepLabel: 'Page 1',
                title: 'Data Akun & Persetujuan',
                description:
                  'Nama lengkap, email, no. telepon, password, konfirmasi password, checklist Syarat & Ketentuan dan Kebijakan Privasi.',
              },
              {
                stepLabel: 'Page 2',
                title: 'Verifikasi OTP',
                description: 'Verifikasi OTP lewat email/HP.',
              },
              {
                stepLabel: 'Page 3',
                title: 'Kelengkapan KYC & Profil',
                description:
                  'NIK, foto KTP, verifikasi wajah, tempat lahir, tanggal lahir, pekerjaan (Karyawan Swasta, PNS, Mahasiswa/Pelajar, Lain-lain).',
              },
            ],
          },
          {
            id: 'uf-2-login',
            label: 'Jika sudah punya akun',
            badgeText: 'Pengguna Terdaftar',
            isPrimary: false,
            steps: [
              {
                stepLabel: 'Login',
                title: 'Login langsung',
                description: 'Masuk menggunakan email dan kata sandi akun EXIT yang telah terdaftar.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'uf-3',
    code: 'UF 3',
    title: 'Dashboard',
    summary: 'Akses menu navigasi utama di dalam area dashboard terautentikasi.',
    layoutType: 'menu-grid',
    steps: [
      {
        number: 1,
        title: 'Menu Dashboard Utama',
        description:
          'Overview, Marketplace, Portfolio, My Offers, My Requests, Negotiations, Activity History, Our Partners, Akun Profile, Profile & Settings, Log Out.',
      },
    ],
    menuItems: [
      'Overview',
      'Marketplace',
      'Portfolio',
      'My Offers',
      'My Requests',
      'Negotiations',
      'Activity History',
      'Our Partners',
      'Akun Profile',
      'Profile & Settings',
      'Log Out',
    ],
  },
  {
    id: 'uf-4',
    code: 'UF 4',
    title: 'Explore Investment',
    summary: 'Marketplace → cari posisi berdasarkan instrumen tersedia (SCF dan P2P Lending) → filter instrumen berdasarkan profil risiko.',
    layoutType: 'linear',
    steps: [
      {
        number: 1,
        title: 'Marketplace',
        description: 'Buka katalog penawaran pengalihan posisi investasi.',
      },
      {
        number: 2,
        title: 'Cari posisi berdasarkan instrumen tersedia (SCF dan P2P Lending)',
        description: 'Telusuri daftar posisi pada instrumen SCF dan P2P Lending.',
      },
      {
        number: 3,
        title: 'Filter instrumen berdasarkan profil risiko',
        description: 'Saring instrumen agar sesuai dengan profil risiko investor.',
      },
    ],
  },
  {
    id: 'uf-5',
    code: 'UF 5',
    title: 'Over Position (Buat Penawaran Take Over)',
    summary: 'Alur 10 langkah untuk menjual atau mengalihkan posisi investasi kepada investor lain melalui EXIT dan platform mitra.',
    layoutType: 'vertical-branch',
    steps: [
      {
        number: 1,
        title: 'Login / Registrasi EXIT',
        description: 'Lender membuat akun atau login.',
        subSteps: ['Jika baru: selesaikan OTP, KYC, dan verifikasi rekening.'],
      },
      {
        number: 2,
        title: 'Pilih menu Marketplace → Jual Posisi Investasi',
      },
      {
        number: 3,
        title: 'Pilih platform mitra',
        description: 'Contoh: Amartha, Danamas, atau platform SCF yang bekerja sama dengan EXIT.',
      },
      {
        number: 4,
        title: 'Hubungkan akun platform mitra melalui mekanisme integrasi resmi',
      },
      {
        number: 5,
        title: 'Verifikasi kepemilikan investasi oleh EXIT',
        description:
          'Mencocokkan identitas investor, kepemilikan posisi, nilai investasi, sisa tenor, status pembayaran, dan kelayakan pengalihan dengan data platform mitra.',
        calloutNote: 'Catatan: posisi dengan kolektibilitas 5 (kolek 5) tidak boleh disetujui.',
      },
      {
        number: 6,
        title: 'Pilih posisi yang ingin dijual dari daftar posisi yang sudah lolos verifikasi',
      },
      {
        number: 7,
        title: 'Buat penawaran take over',
        description:
          'Tentukan harga jual, lihat estimasi diskon atau premi terhadap nilai posisi, setujui ketentuan penjualan.',
      },
      {
        number: 8,
        title: 'Penawaran masuk Marketplace dan ditampilkan ke calon pembeli',
        description: 'Pembeli bisa mengajukan take over atau negosiasi harga.',
      },
      {
        number: 9,
        title: 'Kesepakatan dan konfirmasi mitra',
        description:
          'Setelah harga disetujui, permintaan pengalihan diteruskan ke platform mitra untuk pemeriksaan dan pelaksanaan.',
      },
      {
        number: 10,
        title: 'Take over berhasil',
        description:
          'Setelah platform mitra mengonfirmasi perubahan kepemilikan, transaksi ditandai selesai dan dana diteruskan ke penjual sesuai mekanisme settlement EXIT.',
      },
    ],
  },
  {
    id: 'uf-6',
    code: 'UF 6',
    title: 'Investor Matching',
    summary: 'Hasil profil risiko → persentase kecocokan antara instrumen dan investor ditampilkan di Marketplace → tersedia halaman detail kecocokan → tersedia fitur matching berupa filter.',
    layoutType: 'linear',
    steps: [
      {
        number: 1,
        title: 'Hasil profil risiko',
        description: 'Nilai profil risiko investor dari hasil asesmen akun.',
      },
      {
        number: 2,
        title: 'Persentase kecocokan antara instrumen dan investor ditampilkan di Marketplace',
      },
      {
        number: 3,
        title: 'Tersedia halaman detail kecocokan',
      },
      {
        number: 4,
        title: 'Tersedia fitur matching berupa filter',
      },
    ],
  },
  {
    id: 'uf-7',
    code: 'UF 7',
    title: 'Alur Request',
    summary: 'Proses pembelian instrumen investasi: pilih instrumen → ajukan request → negosiasi dengan penjual → pembelian/konfirmasi.',
    layoutType: 'linear',
    steps: [
      {
        number: 1,
        title: 'Pilih instrumen',
        description: 'Proses pembelian instrumen investasi dari penawaran tersedia.',
      },
      {
        number: 2,
        title: 'Ajukan request',
      },
      {
        number: 3,
        title: 'Negosiasi dengan penjual',
      },
      {
        number: 4,
        title: 'Pembelian/konfirmasi',
      },
    ],
  },
  {
    id: 'uf-8',
    code: 'UF 8',
    title: 'Activity History',
    summary: 'Riwayat seluruh aktivitas pengguna (transaksi, penawaran, request, negosiasi, dan status take over).',
    layoutType: 'linear',
    steps: [
      {
        number: 1,
        title: 'Transaksi',
        description: 'Catatan transaksi penyelesaian dan settlement.',
      },
      {
        number: 2,
        title: 'Penawaran',
        description: 'Riwayat pengajuan penawaran take over.',
      },
      {
        number: 3,
        title: 'Request',
        description: 'Riwayat permintaan pembelian instrumen investasi.',
      },
      {
        number: 4,
        title: 'Negosiasi',
        description: 'Log proses tawar-menawar harga bersama pihak terkait.',
      },
      {
        number: 5,
        title: 'Status take over',
        description: 'Pemantauan status pengalihan hingga selesai.',
      },
    ],
  },
];
