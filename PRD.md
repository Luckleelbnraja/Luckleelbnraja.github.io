# Product Requirements Document (PRD): Personal Portfolio, Resume & CV Hub

## 1. Informasi Proyek
- **Pemilik:** Luck Lee Lumban Raja
- **Domisili:** Manado / Minahasa Utara, Sulawesi Utara, Indonesia
- **Bahasa:** Dwi-bahasa instan **Indonesia (`ID`) / Inggris (`EN`)** dengan penyimpanan preferensi di `localStorage`.
- **Tujuan:** Membangun website portofolio personal yang profesional, berkarakter ("Calm Precision"), responsif di seluruh perangkat (Mobile-First hingga Desktop), dan siap di-hosting gratis di **GitHub Pages**.

## 2. Arah Visual & Animasi ("Calm Precision, Not Loud")
- **Palet Warna:** Latar utama Deep Slate/Charcoal (`#0B0F17`), permukaan kartu `#141B29`, garis batas halus (`1px solid rgba(255,255,255,0.08)`), teks utama `#F8FAFC`, teks sekunder `#94A3B8`, dan satu aksen utama Indigo/Cyan kalem (`#38BDF8` atau `#6366F1`). Hindari warna neon mencolok atau gradasi pelangi.
- **Tipografi:** Sans-serif modern (*Plus Jakarta Sans* / *Inter*) dipadukan dengan *JetBrains Mono* secara terbatas untuk tag metrik, label bagian, dan teknologi.
- **Animasi Terukur & Elegan:**
  - *Staggered entrance animation* halus pada Hero section.
  - *Ambient glow* lembut dan bernapas pelan di belakang foto portrait.
  - Transisi pindah tampilan (`Home`, `Projects`, `Resume`, `CV`, `ProjectDoc`), perpindahan bahasa (`ID / EN`), dan filter kategori proyek yang mulus.
  - *Card hover lift* tipis (`-3px`) dengan highlight border halus.
  - *Scroll reveal* ringan sekali jalan (`once: true`).
  - **Slide-Snap Presentasi Khusus Beranda:** Di layar desktop (`>= 1024px`), halaman Beranda menerapkan `scroll-snap-type: y proximity` dengan tinggi slide proporsional (`min-h`), transisi masuk `fade-in` + geser vertikal + `scale(0.972 → 1.0)` (~480ms `cubic-bezier`), serta indikator navigasi titik vertikal minimalis di sisi kanan layar. Halaman lain (`Projects`, `Resume`, `CV`, `ProjectDoc`) tetap memakai scroll dokumen normal.
  - Wajib mendukung `prefers-reduced-motion`.

## 3. Navigasi & Responsivitas Mobile
- **Top Navbar (Sticky):**
  - **Kiri:** Brand/logo `LL Luck Lee` yang berfungsi sebagai link aktif menuju halaman utama (`#/`), dengan *smooth scroll* ke atas jika sudah berada di beranda.
  - **Sudut Kanan (Minimalis & Proporsional):**
    - Tautan bagian beranda: `About` dan `Contact`.
    - 3 tombol halaman utama yang setara: `Projects`, `Resume`, `CV` dengan *active indicator* yang konsisten.
    - Switcher bahasa ringkas: `ID | EN` (tersimpan di `localStorage`).
  - **Tampilan Mobile (< 768px):** Baris atas menampilkan `LL Luck Lee` + switcher `ID | EN`, dan baris kedua menampilkan navigasi `About`, `Contact`, `Projects`, `Resume`, `CV` secara proporsional tanpa *overflow* horizontal dan tetap nyaman disentuh.

## 4. Arsitektur Halaman & Alur Pengguna
### A. Halaman Beranda (`Home`)
1. **Editorial Split-Hero Section:**
   - **Desktop (`>= 1024px`):** Layout 2 kolom seimbang:
     - **Kiri (55%):** Badge domisili, nama besar **Luck Lee Lumban Raja**, peran (*AI / Computer Vision & Full-Stack Developer*), ringkasan singkat lintas disiplin, tombol menuju `Projects`, `Resume`, dan `CV`, serta tautan cepat (*GitHub*, *LinkedIn*, *Email*).
     - **Kanan (45%):** Foto portrait vertikal besar (`./assets/images/profil-hero.jpeg`, rasio `4:5`) dalam bingkai membulat halus (`rounded-2xl`), *ambient glow* halus, garis tepi tipis transparan, dan bayangan lembut.
   - **Mobile (`< 1024px`):** Foto portrait tampil proporsional tepat di bawah nama & peran.
2. **About Section (Personal & Utuh — ID & EN):**
   - Narasi personal tentang siapa **Luck Lee Lumban Raja**—seorang *builder* & *software developer* asal Manado / Minahasa Utara, Sulawesi Utara yang tertarik membangun beragam sistem lintas disiplin: AI & Computer Vision, web full-stack, otomasi asisten desktop lokal (`JARVIS` & `Mesin Konten`) untuk produktivitas harian, hingga prototipe game di Roblox Studio dan Unity 3D. Menekankan cara kerja yang pragmatis, terstruktur, dan jujur terhadap proses pengembangan.
3. **Capabilities / Core Stack Section:**
   - Pengelompokan terstruktur: *AI & Computer Vision*, *Web, Backend & Database*, *Game & Multimedia Tools*, dan *Workflow & Environment*.
4. **Contact Section (Modern 2-Column Layout — ID & EN):**
   - **Kiri:** Badge status ketersediaan (`Open to Opportunities & Collaboration`), ajakan kolaborasi, dan informasi lokasi Manado / Minahasa Utara, Sulawesi Utara.
   - **Kanan:** Kartu interaktif Email (`luckleeraja@gmail.com` dengan tombol *Kirim Email / Send Email* + *Salin Email / Copy Email* berumpan balik `'Tersalin!'` / `'Copied!'`), serta kartu tautan `GitHub` dan `LinkedIn`.
5. **Footer:**
   - Ringkas dengan navigasi cepat ke `Home`, `Projects`, `Resume`, dan `CV`.
   - *(Catatan: Beranda tidak menampilkan daftar maupun banner kartu proyek; akses menuju halaman `#/projects` tersedia melalui tombol `Projects` di navbar dan tombol CTA di Hero.)*

### B. Halaman `Resume` (Dedicated View — ID & EN)
- Tampilan halaman khusus untuk membaca isi **Resume (1 halaman versi web)** dengan nyaman di HP maupun laptop.
- Tombol utama **`Download Resume (PDF)`** yang mengunduh `./assets/docs/resume.pdf.pdf` + tombol kembali ke beranda.

### C. Halaman `CV` (Dedicated View — ID & EN)
- Tampilan halaman khusus untuk membaca isi lengkap **Curriculum Vitae** (Profil Akademik, Pendidikan, Riset/Publikasi/HKI, Pengalaman Proyek, Keterampilan Teknis).
- Tombol utama **`Download CV (PDF)`** yang mengunduh `./assets/docs/cv.pdf.pdf` + tombol kembali ke beranda.

### D. Halaman `Projects` & Filter Otomatis Real-Time
- Filter kategori: `Semua / All`, `AI & Computer Vision`, `Web & Automation`, `Game Dev` yang memfilter daftar proyek secara **otomatis dan real-time** saat diklik dengan transisi kartu halus.
- **Aturan Kartu Proyek:** Setiap proyek hanya memiliki **1 tombol/link aksi utama** yang setara:
  - **Hosted Project (`type: "external"`):** Membuka URL live/hosting di tab baru (`target="_blank"`).
  - **Local / In-Development Project (`type: "documentation"`):** Membuka halaman dokumentasi khusus di dalam website (`#/projects/:slug`) berisi galeri gambar, latar belakang, arsitektur sistem, fitur utama, tech stack, dan status pengembangan/pengujian yang transparan.

## 5. Daftar Proyek Awal (Pre-populated)
1. **Art_ku — Klasifikasi Gambar Art Asli vs. AI-Generated**
   - Kategori: `AI & Computer Vision` | Tipe: `external` (`https://bit.ly/4iWwbxS`) | Status: `Hosted / Live`
2. **Roblox Studio Interactive Game Prototype**
   - Kategori: `Game Dev` | Tipe: `external` (`https://www.roblox.com/games/138088992261065`) | Status: `Hosted / Live`
3. **JARVIS — Prototipe Asisten AI Desktop Lokal**
   - Kategori: `Web & Automation` | Tipe: `documentation` | Status: `Local Prototype • In Testing`
4. **Mesin Konten — Otomatisasi Generator Video Pendek Lokal**
   - Kategori: `Web & Automation` | Tipe: `documentation` | Status: `Local Prototype • In Testing`
5. **Bagansiapiapi: Zombie Apocalypse (Unity 3D Prototype)**
   - Kategori: `Game Dev` | Tipe: `documentation` | Status: `In Development`

## 6. Non-Functional Requirements
- **100% Static & GitHub Pages Ready:** Tanpa server backend/database; seluruh routing menggunakan *hash routing* (`#/`, `#/projects`, `#/resume`, `#/cv`, `#/projects/:slug`) dan path aset relatif (`./assets/...`).
