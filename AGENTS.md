# EXIT (Early Investment Take Over): Frontend

Platform web untuk investor mengalihkan / mengambil alih posisi investasi.
Tagline: "Your Investment, Your Exit." Ini frontend-only dengan data mock.

## Sumber kebenaran (baca sebelum membuat halaman)
- /docs/mockup/00-overview.png : peta 14 layar (acuan visual)
- /docs/mockup/NN-nama.png     : mockup per layar (jika ada, ini prioritas)
- /docs/screen-spec.md         : isi, state, validasi, navigasi, microcopy
- /docs/tokens.css             : design tokens
- /docs/brand-guideline.md     : aturan brand ringkas
- /docs/assets/logo-full.png   : logo master

## Stack
React + Vite + TypeScript, Tailwind CSS, React Router, Recharts, Lucide React.
Data dari /src/mock/*.json lewat service tipis (`src/services`), bukan hardcode di komponen.

## Aturan wajib
1. Warna, font, radius, spacing HANYA dari tokens.css (dipetakan ke tailwind.config). Dilarang hex lepas.
2. Navy dominan, ivory untuk latar & kartu, gold hanya aksen: tombol utama,
   item sidebar aktif, highlight, nomor tahap, divider. Satu aksi utama per area.
3. Teks di atas gold = navy. Jangan pakai gold sebagai warna teks di atas ivory.
4. Status (Selesai, Dalam Proses, Menunggu, Ditolak, dst.) WAJIB teks + warna, tidak boleh warna saja.
5. Font Inter. Maks dua ketebalan per komponen. Caption minimal 11px.
6. Logo: pakai file master, jangan digambar ulang, jangan diberi efek, jangan diubah rasio.
   Lebar minimum 120px. Di atas navy pakai versi putih (jika belum ada, lihat catatan di brand-guideline.md).
7. Ikon: Lucide, outline, stroke konsisten. Ikon tidak menggantikan label aksi penting.
8. Setiap halaman wajib punya state: default, loading (skeleton), empty, error.
9. Komponen reusable di /src/components (Button, Input, Badge, Card, StatCard, DataRow, Tabs, Select, Stepper, Accordion, AppShell). Jangan duplikasi.
10. Jangan menambah fitur atau elemen di luar mockup dan screen-spec.md.
11. Bahasa UI: Indonesia, profesional, jelas, transparan. Jangan menjanjikan keuntungan atau menyiratkan bebas risiko.
12. Layout desktop-first (1280-1440), tetap responsif: sidebar jadi drawer di bawah 1024px.

## Routing
/ (Landing) | /login | /register | /onboarding | /app/overview | /app/marketplace |
/app/portfolio | /app/offers | /app/requests | /app/negotiations | /app/activity |
/app/partners | /app/help | /app/profile
Akses /app/* tanpa login diarahkan ke /login (auth mock di localStorage boleh di app asli, bukan di artifact).

## Cara kerja
- Kerjakan SATU halaman per task. Setelah selesai: jalankan `npm run dev`, buka browser,
  screenshot, bandingkan dengan mockup, perbaiki selisih.
- Di akhir, tulis apa yang berbeda dari mockup dan asumsi yang diambil.
