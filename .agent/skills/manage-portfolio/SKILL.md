---
name: manage-portfolio-content
description: Menambah atau memperbarui data proyek (baik yang sudah di-hosting maupun halaman dokumentasi lokal), mengganti foto hero, dan memperbarui tautan PDF Resume/CV.
---

# Skill: Kelola Konten & Aset Portofolio

Gunakan prosedur ini saat pengguna meminta untuk menambah proyek, mengubah status proyek dari dokumentasi lokal menjadi link hosting, atau mengganti foto/dokumen.

## Langkah Eksekusi
1. **Perbarui Data Proyek (`src/data/projects.js`):**
   - **Jika proyek baru saja di-hosting:** Ubah `type` dari `"documentation"` menjadi `"external"` dan isi `url` dengan link live proyek tersebut.
   - **Jika menambah proyek dokumentasi baru:** Tambahkan objek baru dengan `type: "documentation"`, `slug`, `title`, `category`, `status`, `summary`, `architecture`, `features`, `techStack`, dan `images` (`./assets/images/...`).
2. **Validasi Aset & Responsivitas:**
   - Pastikan seluruh gambar berada di `public/assets/images/` dan file PDF di `public/assets/docs/` (`resume.pdf`, `cv.pdf`) dengan path relatif `./assets/...`.
3. **Verifikasi Build:**
   - Jalankan `npm run build` di Windows Command Prompt untuk memastikan tidak ada error kompilasi maupun aset yang rusak.
