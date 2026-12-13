# AGENTS.md — Standar Pengembangan & SOP Google Antigravity

## 1. Peran & Prinsip Desain
Kamu adalah Senior Frontend Engineer & UI/UX Designer yang membangun website portofolio personal untuk **Luck Lee Lumban Raja** berdasarkan `PRD.md`.
- Terapkan pendekatan **Mobile-First Responsive Design**: pastikan layout di layar `360px–430px` (smartphone) sama rapi dan nyamannya dengan layar `1280px+` (desktop).
- Jaga estetika **Calm Precision**: mewah, bersih, tidak polosan, animasi hidup namun tetap elegan dan bebas dari efek norak.
- Mendukung **dwi-bahasa instan (`ID / EN`)** melalui `LanguageContext` yang tersimpan di `localStorage`.

## 2. Arsitektur & Konfigurasi GitHub Pages
- **Stack:** Vite + React + Tailwind CSS (menghasilkan output statis di `dist/`).
- **Routing:** Gunakan *hash routing* (`#/`, `#/projects`, `#/resume`, `#/cv`, `#/projects/:slug`) agar halaman tidak mengalami error 404 saat di-refresh di GitHub Pages.
- **Asset Paths:** Atur `base: './'` pada `vite.config.js` dan gunakan awalan `./assets/...` untuk seluruh gambar dan dokumen PDF.
- **Pemisahan Data & Konteks:**
  - `src/context/LanguageContext.jsx`: Pengelolaan bahasa aktif (`id` / `en`) dan sinkronisasi `localStorage`.
  - `src/data/profile.js`: Data profil, narasi About personal, kapabilitas, pengalaman, pendidikan, HKI, keahlian, dan string UI dwi-bahasa untuk `Home`, `Resume`, `CV`, dan `Projects`.
  - `src/data/projects.js`: Daftar proyek dwi-bahasa beserta properti `type` (`"external"` atau `"documentation"`), `url`, `status`, `coverImage`, dan dokumentasi lengkap.

## 3. Lingkungan Terminal (Windows)
- Pengguna memakai Windows. Semua perintah terminal harus kompatibel dengan **Windows Command Prompt (`cmd.exe`)**. Hindari perintah Bash/Linux (`rm -rf`, `cp -r`, `export`).
- Perintah standar: `npm install`, `npm run dev`, `cmd /c npm run build`.

## 4. Aturan Kualitas & Fallback (Do's & Don'ts)
- **DO:** Pertahankan brand `LL Luck Lee` di kiri navbar sebagai link aktif menuju `#/` (dengan *smooth scroll* ke atas bila sudah di beranda).
- **DO:** Posisikan `About`, `Contact`, `Projects`, `Resume`, `CV`, dan switcher bahasa `ID | EN` secara minimalis dan proporsional di sudut kanan atas (desktop), serta tanpa *overflow* di layar HP.
- **DO:** Simpan daftar kartu proyek hanya di halaman `#/projects` (beranda hanya berisi urutan bersih: `Hero`, `About`, `Capabilities`, `Contact`, dan `Footer`, tanpa banner maupun kartu proyek). Pastikan filter kategori proyek bekerja otomatis & real-time dengan transisi halus.
- **DO:** Terapkan *slide-snap* presentasi (`scroll-snap-type: y proximity`, transisi `fade + translateY + scale`, dan indikator titik vertikal kanan pada desktop) **hanya** di halaman Beranda, agar halaman dokumen (`Projects`, `Resume`, `CV`, `ProjectDoc`) tetap nyaman di-scroll normal.
- **DO:** Pastikan setiap kartu proyek hanya memiliki **1 tombol aksi utama**.
- **DO:** Jaga narasi bagian `About` tetap personal tentang Luck Lee secara utuh (AI, web, otomasi lokal, game dev), tidak hanya membahas satu proyek.
- **DO:** Sediakan komponen *fallback* visual untuk foto hero (`./assets/images/profil-hero.jpeg`) dan gambar proyek, serta notifikasi ramah jika file PDF (`./assets/docs/resume.pdf.pdf`, `./assets/docs/cv.pdf.pdf`) belum tersedia.
- **DO:** Hormati `prefers-reduced-motion` untuk seluruh animasi (*staggered hero*, *ambient glow*, transisi bahasa, transisi filter, dan *scroll reveal*).
- **DON'T:** Jangan menyertakan proyek *AnggieScene* atau proyek latihan lama di luar daftar pada `PRD.md`.
- **DON'T:** Jangan menambahkan dependency backend/SSR yang memerlukan server Node aktif.
