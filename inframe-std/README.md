# Inframe.std — Website Jasa Fotografi, Videografi & Aerial Drone (Kebumen)

Website resmi studio visual **Inframe.std** yang berbasis di Kebumen, Jawa Tengah. Dibangun menggunakan React, Vite, dan Tailwind CSS v4 dengan tema sinematik *deep navy* dan aksen *amber* hangat, dilengkapi galeri portofolio interaktif, katalog paket & pricelist, serta formulir booking yang terhubung langsung ke WhatsApp.

## Fitur Utama

- **Navbar Responsif & Sticky**: Navigasi cepat (`Beranda`, `Portofolio`, `Paket & Harga`, `Booking`), drawer menu mobile, dan tombol CTA `Booking Jadwal`.
- **Hero Section Sinematik**: Penjelasan layanan fotografi, videografi 4K, dan aerial drone di Kebumen dan sekitarnya.
- **Galeri Portofolio Interaktif**:
  - Filter kategori: `Semua`, `Wedding & Prewedding`, `Wisuda`, `Yearbook`, `Ulang Tahun / Party`, dan `Drone / Aerial`.
  - Modal *Lightbox Preview* dengan detail lokasi/tahun, navigasi *Prev/Next*, dukungan tombol keyboard (`Escape`, `ArrowLeft`, `ArrowRight`), serta tombol `Booking Konsep Serupa`.
- **Katalog Paket & Pricelist Bertab**:
  - Kategori tab: `Wisuda`, `Yearbook`, `Wedding`, `Ulang Tahun`, dan `Layanan Drone`.
  - Masing-masing kategori memiliki 3 pilihan paket (`Basic`, `Standard`, `Exclusive`) lengkap dengan estimasi harga, durasi, output file/cetak, dan tombol `Pilih Paket Ini` yang otomatis menggulir ke formulir booking serta mengisi paket terpilih.
- **Formulir Booking Terintegrasi WhatsApp**:
  - Input tervalidasi untuk Nama Pemesan, Nomor WhatsApp, Pilihan Kategori & Paket, Tanggal Acara, Lokasi Pemotretan, dan Catatan Tambahan.
  - Mengarahkan ke `https://wa.me/6285233749306` dengan format pesan otomatis yang rapi.
- **Data Terpisah & Siap Supabase**:
  - Seluruh data portofolio dan paket harga tersimpan di `src/data/inframeData.js`.
  - Klien opsional Supabase tersedia di `src/lib/supabase.js`.

## Teknologi yang Digunakan

- **React 19** + **React Router DOM 7**
- **Vite 8**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Lucide React** (ikon UI)
- **@supabase/supabase-js** (siap untuk integrasi database)
- **Oxlint** (linting kode)

## Struktur Folder

```text
inframe-std/
├── public/
├── src/
│   ├── components/
│   │   ├── BookingSection.jsx
│   │   ├── Footer.jsx
│   │   ├── HeroSection.jsx
│   │   ├── Navbar.jsx
│   │   ├── PortfolioGallery.jsx
│   │   └── PricingSection.jsx
│   ├── data/
│   │   └── inframeData.js      # Data portofolio, paket harga & info studio
│   ├── lib/
│   │   ├── supabase.js         # Inisialisasi klien Supabase (opsional)
│   │   └── whatsapp.js         # Formatter Rupiah, tanggal & URL WhatsApp
│   ├── pages/
│   │   └── Home.jsx            # Halaman utama website
│   ├── App.jsx
│   ├── index.css               # Konfigurasi Tailwind CSS v4 & tema
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Cara Menjalankan di Lokal

1. Masuk ke folder project:
   ```bash
   cd inframe-std
   ```
2. Install dependensi (jika belum):
   ```bash
   npm install
   ```
3. Jalankan server pengembangan:
   ```bash
   npm run dev
   ```
4. Buka alamat yang tampil di terminal (umumnya `http://localhost:5173/`).

### Perintah Lainnya

- `npm run build` — Membuat bundle produksi di folder `dist/`
- `npm run preview` — Meninjau hasil build produksi
- `npm run lint` — Menjalankan pemeriksaan kode dengan `oxlint`

## Kustomisasi Konten & Integrasi Supabase

- **Edit data statis**: Ubah `src/data/inframeData.js` untuk mengganti gambar, lokasi, harga paket, atau informasi kontak. Jika memakai foto lokal, simpan foto di `public/images/` dan gunakan path `/images/nama-foto.jpg`.
- **Integrasi Supabase (opsional)**: Buat file `.env` di dalam folder `inframe-std/` lalu isi:
  ```env
  VITE_SUPABASE_URL=https://project-id.supabase.co
  VITE_SUPABASE_ANON_KEY=your-anon-key
  ```
