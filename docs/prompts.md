# Urutan prompt untuk Antigravity (satu langkah = satu task)
Sebelum tiap prompt: lampirkan PNG mockup layar terkait. Gunakan Planning mode.

## 1. Foundation
Baca AGENTS.md, /docs/tokens.css, /docs/brand-guideline.md. Setup React + Vite + TypeScript + Tailwind + React Router + Recharts + Lucide. Petakan token ke tailwind.config, muat font Inter. Buat routing kosong sesuai AGENTS.md dengan halaman placeholder. Jelaskan struktur folder.

## 2. Komponen dasar
Buat Button (primary gold/secondary outline navy/disabled), Input (label, helper, error), Select, Badge status (teks+warna), Card, StatCard, DataRow, Tabs, Stepper, Accordion. Halaman /dev/components untuk melihat semua variannya. Hanya pakai token.

## 3. AppShell
Buat AppShell sesuai 05-overview.png: sidebar navy (menu sesuai screen-spec.md, item aktif gold, Profile & Settings di bawah), topbar (notifikasi, dropdown Investor). Responsif: drawer di bawah 1024px. Logo dari /docs/assets/logo-full.png (lihat catatan logo di brand-guideline.md).

## 4. Overview, Marketplace, Portfolio
Bangun per halaman sesuai PNG dan screen-spec.md. Data dari /src/mock. Semua state (loading/empty/error). Jangan tambah elemen di luar mockup. Setelah selesai, screenshot dan bandingkan dengan mockup.

## 5. My Offers, My Requests, Negotiations, Activity History
Reuse DataRow, Tabs, Badge. Satu halaman per task.

## 6. Auth dan onboarding
Login, Register, Registrasi Investor (stepper 4 langkah) dengan validasi sesuai screen-spec.md.

## 7. Partners, Help & Support, Profile & Settings
Sesuai screen-spec.md. Nama mitra pakai placeholder.

## 8. Landing Page
Sesuai 04-landing.png. Navbar scroll ke section. CTA ke /register.

## 9. Design QA
Cek warna=token, font, spacing kelipatan 8, semua state, navigasi, status berlabel teks, tampilan 1280/1440 dan tablet.
