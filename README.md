# Sumestawsome Portfolio & CMS (`sumestawsome.xyz`)

Repositori resmi situs portofolio, katalog karya, layanan kreatif, dan blog teknis **Sumestawsome**. Aplikasi web ini dirancang dengan pendekatan geometri siku tajam (`rounded-none`), elevasi datar tanpa bayangan (`shadow-none`), serta dilengkapi sistem manajemen konten (CMS) terintegrasi dan pustaka komponen UI mandiri.

**Live Production:** [https://sumestawsome.xyz](https://sumestawsome.xyz)

---

## Fitur Utama

### 1. Halaman Publik & Blog Teknis
* **Beranda & Showcase:** Menampilkan profil layanan kreatif, metrik pencapaian, daftar karya pilihan (*featured projects*), dan jalur konsultasi langsung.
* **Katalog Karya (`/karya`):** Galeri portofolio web development, desain grafis, dan motion graphics dengan filter kategori serta pagination berbasis Firestore.
* **Blog Teknis (`/blog`):** Dilengkapi 6 kategori baku, pencarian cepat, daftar isi otomatis (*Table of Contents*), syntax highlighting dengan tombol salin kode, tombol salin artikel dalam format Markdown untuk referensi AI, serta menu bagikan multi-platform berparameter UTM.

### 2. CMS Admin & Analitik (`/admin`)
* **Proteksi Rute:** Seluruh halaman pengelolaan dikunci menggunakan `AdminRouteGuard` berbasis Firebase Authentication.
* **Analitik Kunjungan 7 Hari Terakhir:** Melacak jumlah tayangan per artikel dengan deduplikasi sesi (`sessionStorage`), daftar artikel yang dikunjungi dalam 7 hari terakhir, deteksi platform asal pengunjung (Google Search, WhatsApp, Instagram, LinkedIn, X, Facebook, Direct), serta rasio perangkat Mobile vs Desktop.
* **Manajemen Konten Lengkap:** CRUD artikel blog, karya portofolio, dan profil penulis, lengkap dengan fitur impor draf dari JSON dan unggah gambar terintegrasi.

### 3. Sumestawsome UI Kit (`src/components/ui/`)
* Pustaka berisi 27+ komponen reusable (`Button`, `Card`, `StatCard`, `Table`, `Alert`, `Toast`, `Modal`, `ConfirmDialog`, `FileDropzone`, `Tabs`, `Skeleton`, dan lainnya) yang mendukung adaptasi permukaan terang (publik) dan gelap (admin) melalui `SurfaceProvider`.
* Halaman katalog interaktif tersedia untuk admin pada rute `/admin/design-system`.

### 4. Optimasi SEO & Deployment
* **Dynamic OpenGraph Meta Injection (`functions/blog/`):** Cloudflare Pages Functions menyuntikkan meta tag judul, deskripsi, dan gambar OpenGraph spesifik per slug artikel untuk crawler media sosial maupun mesin pencari.
* **Sitemap Otomatis (`scripts/`):** Menghasilkan dan menyinkronkan `public/sitemap.xml` secara otomatis setiap kali proses build produksi dijalankan.

---

## Tech Stack

* **Frontend:** React, Vite, Tailwind CSS
* **Tipografi & Token Desain:** Sora (Heading & Brand), Inter (Body), DM Mono (Metadata & Kode), warna aksen `semesta` (`#5b21b6`)
* **Backend & Database:** Firebase Authentication & Cloud Firestore
* **Media & Hosting:** Cloudinary, Cloudflare Pages, Cloudflare Pages Functions

---

## Struktur Direktori

```text
sumestawsome-portfolio/
├── functions/
│   └── blog/                 # Cloudflare Pages Functions untuk injeksi meta tag OpenGraph dinamis
├── public/                   # Aset statis dan sitemap.xml hasil generate
├── scripts/                  # Skrip utilitas SEO dan generator sitemap saat build
├── src/
│   ├── components/
│   │   ├── admin/            # Layout panel admin dan route guard autentikasi
│   │   ├── blog/             # Kartu artikel, sidebar CTA, code block, dan daftar isi
│   │   └── ui/               # 27+ komponen Design System reusable (rounded-none)
│   ├── context/              # Context autentikasi dan state global
│   ├── data/                 # Data statis layanan dan fallback katalog
│   ├── lib/                  # Konfigurasi Firebase dan helper utilitas
│   └── pages/
│       ├── admin/            # Dashboard blog, karya, penulis, editor, dan katalog UI Kit
│       └── frontpages/       # Halaman beranda, karya, layanan, tentang, blog, dan detail artikel
├── .env.example              # Contoh variabel environment yang dibutuhkan
└── vite.config.js            # Konfigurasi bundler Vite dan alias path @/

```
## Menjalankan Proyek di Lokal

1. **Clone repositori ini:**
```bash
git clone [https://github.com/sumestawsome/sumestawsome-portfolio.git](https://github.com/sumestawsome/sumestawsome-portfolio.git)
cd sumestawsome-portfolio

```


2. **Instal dependensi:**
```bash
npm install

```


3. **Siapkan konfigurasi environment:**
Salin file `.env.example` menjadi `.env`, lalu isi kredensial proyek Firebase dan konfigurasi layanan pendukung milikmu:
```bash
cp .env.example .env

```


4. **Jalankan server pengembangan:**
```bash
npm run dev

```


5. **Build untuk produksi:**
```bash
npm run build

```



---

## Lisensi & Hak Cipta

Hak cipta kode sumber dan identitas visual dimiliki oleh **Putu Agus Sumerta Yasa (Sumestawsome)**. Repositori ini dipublikasikan sebagai portofolio rekayasa perangkat lunak dan dokumentasi arsitektur pengembangan web.
