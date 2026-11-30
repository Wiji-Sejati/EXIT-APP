# Screen Spec EXIT (14 layar)
Acuan visual: `/docs/mockup/00-overview.png` (peta) dan PNG per layar. Dokumen ini melengkapi
hal yang tidak terlihat di gambar: navigasi, validasi, state, microcopy.
Data mock: user "Wiji Sejati Sukmoyadi", wiji.sejati@email.com, role Investor.

## Global
**AppShell (layar 05-14):** sidebar navy 240px + topbar 64px + konten (maks 1200px).
- Logo di atas sidebar. Menu (ikon Lucide + label): Overview, Marketplace, Portfolio, My Offers,
  My Requests, Negotiations, Activity History, Our Partners, Help & Support.
  Profile & Settings di bagian bawah sidebar. Item aktif: penanda gold.
- Topbar: judul halaman + subteks kiri; kanan: ikon notifikasi, dropdown profil "Investor"
  (isi: Profil Saya, Logout).
- Di bawah 1024px: sidebar jadi drawer dengan tombol menu.

**Status badge (teks + warna):**
| Label | Warna |
|---|---|
| Selesai, Disetujui, Mitra Resmi, Terverifikasi, Berhasil | success |
| Menunggu, Dalam Proses, Dalam Negosiasi | pending |
| Ditolak, Dibatalkan | error |
| Disepakati | success |
| Informasi | info |

**Format:** Rupiah `Rp325.000.000`, persen `8,21% p.a.`, tanggal `10 Nov 2026, 14.32`.
**State global:** loading = skeleton; error = "Data belum bisa dimuat. Coba lagi." + tombol Coba Lagi.

---
## 01 Login `/login`
- Layout: panel kiri bidang navy dengan sweep gold (atau foto jika ada), kartu form kanan di ivory.
- Konten: logo, H1 "Masuk ke Akun EXIT", sub "Kelola investasi dan take-over posisi Anda dengan aman dan mudah."
- Field: Email, Password (toggle tampil/sembunyi), checkbox "Ingat saya", link "Lupa Password?"
- Aksi utama: **Masuk** (gold). Footer: "Belum punya akun? Daftar Sekarang" -> /register
- Validasi: email format valid; password wajib. Error: "Email atau password belum sesuai. Periksa kembali."
- Sukses -> /app/overview. Loading: tombol "Memproses..." disabled.
- Mock auth: email apa saja + password minimal 8 karakter dianggap berhasil.

## 02 Register `/register`
- H1 "Buat Akun EXIT", sub "Mulai perjalanan investasi Anda di EXIT."
- Field: Nama Lengkap, Email, Nomor Telepon (+62, helper "Contoh: 812-3456-7890"), Password (helper "Minimal 8 karakter, kombinasi huruf dan angka").
- Checkbox wajib: "Saya setuju dengan Syarat & Ketentuan dan Kebijakan Privasi EXIT." (tautan)
- Aksi utama: **Daftar**. Footer: "Sudah punya akun? Masuk" -> /login
- Validasi langsung per field. Daftar disabled sampai checkbox dicentang.
- Sukses -> /onboarding.

## 03 Registrasi Investor `/onboarding`
- Stepper 4 langkah (nomor tahap gold): 1 Data Akun, 2 Verifikasi Identitas, 3 Data Rekening, 4 Selesai. Teks "Langkah n dari 4".
- Langkah 1 Data Akun: Nama Lengkap, Email, Nomor Handphone, Buat Password, Konfirmasi Password, checkbox persetujuan Syarat & Ketentuan dan Kebijakan Privasi.
- Langkah 2 Verifikasi Identitas: NIK (16 digit), unggah foto KTP, unggah swafoto. Helper: "Lengkapi data untuk melanjutkan proses verifikasi." (unggah file cukup simulasi UI)
- Langkah 3 Data Rekening: Nama Bank (select), Nomor Rekening, Nama Pemilik (harus sesuai identitas).
- Langkah 4 Selesai: ringkasan + "Akun Anda sedang diverifikasi." tombol **Ke Dashboard** -> /app/overview.
- Aksi utama tiap langkah: **Lanjutkan** (gold). Ada tombol Kembali (sekunder). Footer: "Sudah punya akun? Masuk ke Akun".
- Validasi: konfirmasi password harus sama. Error: "Konfirmasi password belum sama."

## 04 Landing Page `/`
- Navbar: logo, Beranda, Fitur, Cara Kerja, Mitra, FAQ (scroll ke section), tombol Masuk (sekunder) dan Daftar (gold).
- Hero (bidang navy + sweep gold): H1 "Wujudkan Likuiditas Investasi Lebih Fleksibel";
  teks "EXIT adalah platform take-over posisi investasi yang menghubungkan investor dengan peluang likuiditas secara transparan dan terstruktur."
  CTA utama **Mulai Investasi** -> /register; sekunder **Pelajari Cara Kerja** -> scroll #cara-kerja.
- 4 kartu fitur: Early Liquidity (Akses likuiditas sebelum jatuh tempo), Terpercaya & Aman (Sesuai regulasi OJK dan berstandar KYC/AML — *tampilkan hanya jika klaim terverifikasi*), Multi-Platform (Terintegrasi dengan berbagai mitra investasi), Transparan (Informasi investasi yang jelas dan lengkap).
- Section tambahan (ringkas): Cara Kerja (3 langkah: Temukan, Ajukan/Negosiasi, Selesaikan), Mitra, FAQ (3 item), footer.
- Catatan: hindari janji "cepat" atau untung. Tidak ada klaim bebas risiko.

## 05 Overview `/app/overview`
- Judul "Overview", sub "Selamat datang kembali, Wiji!" Teks kecil "Kelola investasi dan take-over posisi Anda."
- 3 StatCard: Nilai Portofolio Rp325.000.000 | Total Imbal Hasil Rp26.715.000 | Posisi Aktif 8 Posisi.
- Ringkasan Aktivitas (list): Penawaran Baru 3, Permintaan Take-over 2, Negosiasi Aktif 1. Ketuk baris -> /app/offers, /app/requests, /app/negotiations.
- Performa Portofolio: area/line chart Jan-Mei, badge +8,21%, dropdown periode.
- Banner navy "Temukan Peluang Take-over" + "Jelajahi posisi investasi dari berbagai mitra terpercaya." CTA gold **Ke Marketplace** -> /app/marketplace.
- Empty (user baru): "Belum ada posisi aktif. Mulai dari Marketplace."

## 06 Marketplace `/app/marketplace`
- Judul "Marketplace", sub "Temukan posisi investasi yang sesuai dengan preferensi Anda."
- Search "Cari posisi investasi...", dropdown: Semua Instrumen, Tenor, Return.
- Tab: Semua Penawaran, P2P Lending, SCF, Securities Crowdfunding.
- Kolom kiri Filter Penawaran: toggle "Prioritaskan yang sesuai dengan Profil Saya", Mitra Investasi (checkbox: Semua Mitra, Amartha, Bizhare), Tingkat Return (range). Teks "32 Penawaran Tersedia", urutkan "Return Tertinggi".
- Grid 3 kolom kartu: gambar/placeholder, badge instrumen, judul, nominal, return p.a., tenor, bar progres pendanaan (%), tombol **Lihat Detail** (gold).
- Klik Lihat Detail -> modal/panel detail (ringkasan, risiko, biaya, tombol "Ajukan Penawaran"; teks "Periksa kembali informasi posisi sebelum mengajukan penawaran.").
- Empty: "Belum ada penawaran yang cocok. Ubah filter Anda." Loading: skeleton 6 kartu.
- Data: /src/mock/offerings.json (minimal 12 item, tampil 32 jika perlu).

## 07 Portfolio `/app/portfolio`
- 3 StatCard: Total Portofolio Rp325.000.000 | Total Imbal Hasil Rp26.715.000 | Rata-rata Return 8,21% p.a.
- Komposisi Portofolio: donut P2P Lending 60%, SCF 40% + legenda.
- Performa Portofolio: line chart Jan-Mei, dropdown 6 Bulan (1/3/6/12 bulan).
- Empty: "Portofolio Anda masih kosong."

## 08 My Offers `/app/offers`
- Judul "My Offers", sub "Kelola penawaran yang Anda buat maupun penawaran yang Anda ikuti."
- Tab: Penawaran Saya (Jual) | Penawaran yang Saya Ikuti (Beli). Tombol gold **Buat Penawaran Baru**. Filter: Semua Instrumen, Semua Status.
- Baris: ikon, judul "Take-over Proyek UMKM", tenor, nominal, selisih harga (mis. -2,1%), status badge. Status: Menunggu, Disetujui, Ditolak.
- Buat Penawaran Baru -> modal form: pilih posisi, harga penawaran, catatan. Tombol "Ajukan Penawaran".
- Empty: "Belum ada penawaran. Buat penawaran pertama Anda."

## 09 My Requests `/app/requests`
- Sub "Kelola permintaan take-over yang Anda ajukan."
- Tab: Permintaan Saya (Beli) | Permintaan Saya (Jual). Tombol gold **Buat Permintaan Baru**.
- Baris mirip My Offers dengan judul "Ambil Alih Posisi UMKM". Status: Menunggu, Disetujui, Ditolak.
- Empty: "Belum ada permintaan take-over."

## 10 Negotiations `/app/negotiations`
- Sub "Lakukan negosiasi harga dan ketentuan take-over secara aman."
- Tab: Negosiasi Aktif | Riwayat Negosiasi. Tombol gold **Buat Permintaan Baru**.
- Baris: judul, tenor, nominal, status: Dalam Negosiasi, Disepakati, Dibatalkan.
- Klik baris -> panel detail: riwayat tawaran, input harga balasan, tombol Setujui / Tolak. Teks "Tinjau perubahan harga dan ketentuan sebelum menyetujui penawaran."
- Empty: "Belum ada negosiasi aktif."

## 11 Activity History `/app/activity`
- Sub "Lihat riwayat aktivitas dan transaksi Anda."
- Filter: Semua Aktivitas, Semua Instrumen. Daftar: Take-over Berhasil (Selesai), Permintaan Take-over (Dalam Proses), Negosiasi (Dibatalkan); tiap baris: tanggal-jam dan nominal.
- Empty: "Belum ada aktivitas."

## 12 Our Partners `/app/partners`
- Sub "Mitra platform investasi yang terintegrasi dengan EXIT."
- Grid 4 kartu: logo, badge instrumen (P2P Lending / SCF), badge "Mitra Resmi", tombol **Lihat Detail**.
- **PENTING:** nama mitra di mockup (Amartha, Danamas, Bizhare, Investree) adalah merek nyata.
  Selama belum ada kerja sama/izin, pakai nama dan logo placeholder (mis. "Mitra A", "Mitra B").
  Jangan menampilkan badge "Mitra Resmi" untuk pihak yang bukan mitra nyata.

## 13 Help & Support `/app/help`
- Sub "Temukan jawaban, panduan, dan bantuan terkait penggunaan EXIT."
- Search "Cari bantuan, misalnya 'cara take-over' atau 'verifikasi akun'".
- 4 kartu kategori: Panduan Penggunaan, Akun & Verifikasi, Transaksi & Take-over, Biaya & Pembayaran.
- FAQ accordion: "Apa itu EXIT dan bagaimana cara kerjanya?", "Bagaimana cara melakukan take-over posisi investasi?", "Apa saja instrumen investasi yang tersedia di EXIT?" (jawaban tulis sendiri, jujur, tanpa janji untung).
- Hubungi Tim Support: Live Chat (balasan langsung dari tim support), Email support@exit.id, WhatsApp +62 811-1234-5678 (data dummy).
- Search tanpa hasil: "Tidak ada hasil. Coba kata kunci lain."

## 14 Profile & Settings `/app/profile`
- Sub "Kelola informasi akun, preferensi, dan keamanan Anda di EXIT."
- Kolom kiri menu: Profil Saya (aktif), Keamanan Akun, Profil Risiko, Notifikasi, Preferensi, Dokumen Saya, Logout. Kartu profil: avatar, nama, "Investor", badge "Akun Terverifikasi".
- Profil Saya: Nama Lengkap, Nomor Handphone, Email (badge Terverifikasi), Alamat Domisili. Tombol outline **Edit Profil**.
- Verifikasi Akun: Verifikasi Identitas (KYC), Verifikasi Rekening Bank, Verifikasi Investor, masing-masing berstatus.
- Profil Risiko Investor: "Moderate (Menengah)" + indikator gauge dan teks penjelas.
- Logout -> konfirmasi "Keluar dari akun? Anda perlu masuk lagi untuk melanjutkan." -> /login.

---
## Alur utama
```mermaid
flowchart LR
  L[Landing /] --> R[Register]
  L --> Lg[Login]
  R --> O[Registrasi Investor]
  O --> D[Overview]
  Lg --> D
  D --> M[Marketplace]
  M --> Of[Ajukan Penawaran]
  Of --> N[Negosiasi]
  N --> H[Activity History]
```
