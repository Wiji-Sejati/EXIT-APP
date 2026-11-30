# Brand Guideline: EXIT (ringkasan untuk build)
Sumber lengkap: EXIT Brand Guideline v1.0 (Nov 2026). Berkas ini meringkas yang dipakai saat coding.

## Brand
- EXIT = Early Investment Take Over. Tagline: *Your Investment, Your Exit.*
- Karakter: profesional, terpercaya, transparan, terstruktur, mudah dipakai.
- Promise: "A clearer way to transfer investment positions."

## Warna (hex + fungsi)
| Token | Hex | Fungsi |
|---|---|---|
| navy | #081F3B | Primer. Sidebar, header, teks utama, bidang kontras |
| ivory | #F8F5EF | Latar halaman, area konten, permukaan kartu |
| gold | #D4A657 | Aksen terukur: tombol utama, item aktif, highlight, nomor tahap, divider |
| success | #2E8B57 | Selesai, Disetujui, Mitra Resmi, Terverifikasi |
| pending | #D99028 | Menunggu, Dalam Proses, Dalam Negosiasi |
| error | #C94C4C | Ditolak, Dibatalkan, error form |
| info | #2C8C83 | Informasi netral |
Proporsi: navy + ivory fondasi; gold bukan pemenuhan bidang; status hanya di label/indikator.

## Tipografi (Inter)
H1 Bold 32-36 | H2 SemiBold 22-24 | Subheading SemiBold 16-18 | Body Regular 14-16 | Caption Medium 11-12.
Hindari all-caps untuk paragraf panjang dan huruf dekoratif.

## Logo
- File master: `docs/assets/logo-full.png` (full color, latar ivory, rasio asli).
- Clear space: setinggi huruf kapital "E". Lebar minimum digital 120px.
- Dilarang: meregangkan, memutar, memotong, mengganti warna, outline/glow/shadow/3D, ubah huruf/jarak.
- Latar: full color di ivory/putih. Di navy/gelap wajib versi putih (reversed).
- **TODO tim brand:** file `logo-full.png` masih berlatar ivory (bukan transparan) dan versi
  reversed/monokrom belum ada. Sampai tersedia, tampilkan logo di atas "plat" ivory di sidebar
  navy. Jangan menggambar ulang logo.

## Elemen grafis
- Garis lengkung/sweep gold tipis sebagai aksen cover, banner, pemisah section.
- Bidang geometris sederhana, garis tipis untuk divider dan batas kartu.
- Hindari foto gedung generik sebagai elemen wajib. Alternatif: bidang navy + sweep gold.
- Foto: realistis, profesional, cahaya natural. Hindari efek futuristik dan ilustrasi berlebihan.
- Ikon: outline konsisten (Lucide).

## Komponen
- **Sidebar navy**, item aktif dengan penanda gold. Menu: Overview, Marketplace, Portfolio, My Offers,
  My Requests, Negotiations, Activity History, Our Partners, Help & Support; **Profile & Settings**
  ditaruh di bagian bawah sidebar (dan juga lewat dropdown profil di topbar).
- **Kartu:** ivory/putih, radius 16, garis tipis, shadow sangat ringan.
- **Tombol:** primer gold (teks navy): Masuk, Daftar, Lihat Detail, Buat Penawaran. Sekunder: outline navy.
  Satu aksi utama per area.
- **Status:** teks + warna, tidak boleh warna saja.
- **Form:** field dikelompokkan per tahap, helper text untuk format, validasi langsung, alasan jelas saat gagal.

## Nada bahasa
Jelas, transparan, meyakinkan tanpa berlebihan, kalimat aktif. Tampilkan nilai, tenor, biaya, risiko terbuka.
Tidak ada janji untung / bebas risiko.
- Marketplace: "Temukan posisi investasi yang sesuai dengan preferensi Anda."
- Buat penawaran: "Periksa kembali informasi posisi sebelum mengajukan penawaran."
- Verifikasi: "Lengkapi data untuk melanjutkan proses verifikasi."
- Negosiasi: "Tinjau perubahan harga dan ketentuan sebelum menyetujui penawaran."
- Status: "Penawaran Anda sedang menunggu konfirmasi dari pihak terkait."

## Do dan Don't
- Do: gold untuk satu aksi utama per area. Don't: gold sebagai teks kecil di atas ivory.
- Do: label teks pada status. Don't: status hanya dengan warna.
- Do: token dari tokens.css. Don't: hex lepas di komponen.
