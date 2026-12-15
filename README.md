# PT. Sorong Energi Tbk. — Company Profile Website

> **Prototipe Simulasi Akademik** — Website company profile PT. Sorong Energi Tbk. dikembangkan sebagai tugas akademik (Vibe Coding Assignment). Seluruh data, gambar, dan informasi perusahaan merupakan **data simulasi** dan **bukan data perusahaan nyata**.

![Next.js](https://img.shields.io/badge/Next.js-16.4.6-black?logo=next.js)
![React](https://img.shields.io/badge/React-19.2.6-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-3178C6?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.1.17-06B6D4?logo=tailwindcss)
![Drizzle ORM](https://img.shields.io/badge/Drizzle_ORM-0.45.2-C5F74F?logo=drizzle)

---

## 📋 Deskripsi Proyek

Website company profile ini dibangun untuk mensimulasikan kebutuhan digital PT. Sorong Energi Tbk., perusahaan energi yang berfokus pada solusi energi terbarukan, infrastruktur energi, dan keberlanjutan di wilayah Papua Barat Daya dan sekitarnya.

### Fitur Utama

#### 🌐 Website Publik (Public Website)
| Halaman | Deskripsi |
|---------|-----------|
| **Beranda** | Hero section, komitmen perusahaan, ringkasan tentang, layanan unggulan, proyek utama, ESG, berita terbaru, kontak |
| **Tentang Kami** | Profil perusahaan, sejarah, visi misi, nilai, budaya, statistik, kolaborasi |
| **Layanan** | Daftar layanan dengan pencarian, filter kategori, card detail |
| **Detail Layanan** | Modal detail lengkap layanan dengan CTA ke kontak |
| **Proyek** | Portofolio proyek dengan tab status (Perencanaan/Dalam Pengerjaan/Selesai), pencarian |
| **Detail Proyek** | Modal detail proyek dengan spesifikasi teknis |
| **Keberlanjutan** | Komitmen ESG (Lingkungan, Sosial, Tata Kelola), statistik, target 2030 |
| **Berita & Artikel** | Daftar berita dengan pencarian, filter kategori |
| **Detail Berita** | Modal artikel lengkap dengan penulis, tanggal, kategori |
| **Kontak** | Informasi kantor, formulir kontak dengan validasi |

#### 🔐 CMS Administrator (Admin Panel)
| Modul | Fitur |
|-------|-------|
| **Login** | Autentikasi simulasi (email/password), show/hide password, akun demo |
| **Dashboard** | Statistik dinamis (layanan, proyek, berita, pesan), pesan terbaru, aksi cepat, aktivitas terkini |
| **Kelola Layanan** | CRUD lengkap, pencarian, filter status, validasi form, konfirmasi hapus |
| **Kelola Proyek** | CRUD lengkap, pencarian, filter status, validasi form, konfirmasi hapus |
| **Kelola Berita** | CRUD lengkap, pencarian, filter status (Terbit/Draf), validasi form, konfirmasi hapus |
| **Pesan Masuk** | Daftar pesan dari formulir kontak, filter status (Belum/Sudah Dibaca), detail modal, balas via email, hapus |
| **Logout** | Keluar dari sesi admin |

---

## 🛠 Technology Stack

| Kategori | Teknologi |
|----------|-----------|
| **Framework** | Next.js 16.4.6 (App Router, Turbopack) |
| **UI Library** | React 19.2.6 |
| **Language** | TypeScript 5.9.3 |
| **Styling** | Tailwind CSS 4.1.17 |
| **Icons** | Lucide React |
| **Database ORM** | Drizzle ORM 0.45.2 (siap Supabase/PostgreSQL) |
| **State Management** | React Context + Local Storage |
| **Linting** | ESLint 9.39.4 (Next.js config) |
| **Package Manager** | npm |

---

## 🚀 Instalasi & Pengembangan Lokal

### Prasyarat
- Node.js 20+ 
- npm 10+

### Langkah Instalasi

```bash
# 1. Clone / masuk ke direktori proyek
cd sorong-energi-web-application

# 2. Install dependencies
npm install

# 3. Salin file environment example
cp .env.example .env.local

# 4. Jalankan development server dengan Turbopack
npm run dev
```

### Akses Aplikasi
- **Website Publik**: http://localhost:3000
- **CMS Admin**: http://localhost:3000/admin

### Kredensial Admin (Simulasi)
```
Email: admin@sorongenergi.example.id
Password: admin123
```

---

## 📜 Scripts Tersedia

| Perintah | Deskripsi |
|----------|-----------|
| `npm run dev` | Jalankan development server dengan Turbopack |
| `npm run build` | Build production |
| `npm run start` | Jalankan production server |
| `npm run lint` | Jalankan ESLint |
| `npm run typecheck` | Jalankan TypeScript type checking |

---

## 🗄️ Database Integration Preparation

### Arsitektur Data Layer

Aplikasi menggunakan **Modular Data Access Layer** (`src/lib/data-adapter.ts`) yang mendukung dua mode:

1. **Local Storage Mode** (Default) — Prototype tanpa database
2. **Database Mode** (Supabase/PostgreSQL) — Production ready

### Skema Database (Drizzle ORM)

Tabel-tabel sudah didefinisikan di `src/db/schema.ts`:

```typescript
// Tabel utama
- layanan (services)
- proyek (projects) 
- berita (news/articles)
- pesan_masuk (contact messages)
- admin_users (admin authentication)
```

### Migrasi ke Supabase

1. **Buat project Supabase** baru di https://supabase.com
2. **Dapatkan DATABASE_URL** dari Settings → Database → Connection string
3. **Update .env.local**:
   ```env
   DATABASE_URL=postgresql://postgres:password@db.xxx.supabase.co:5432/postgres
   ```
4. **Push skema ke database**:
   ```bash
   npx drizzle-kit push
   ```
5. **Seed data awal** (opsional, via Supabase Dashboard atau script custom)

### Catatan Penting
- Aplikasi **tidak memerlukan DATABASE_URL** untuk berjalan (mode Local Storage)
- Build production **berhasil tanpa database** (mock adapter)
- Saat DATABASE_URL dikonfigurasi, aplikasi otomatis beralih ke mode database
- Password admin di mode database harus menggunakan **bcrypt hash**, bukan plain text

---

## 🔐 Autentikasi

### Mode Saat Ini (Local Storage)
- Hardcoded credentials di `src/lib/data.ts`
- Session disimpan di `localStorage` (key: `se_auth`)
- **TIDAK AMAN untuk production** — hanya untuk simulasi akademik

### Mode Database (Future - Supabase Auth)
- Tabel `admin_users` dengan `password_hash` (bcrypt)
- Integrasi Supabase Auth untuk:
  - Email/password login
  - Magic link / OTP
  - Social providers (Google, GitHub)
  - Row Level Security (RLS)
  - Session management dengan JWT

---

## 🎨 Desain & UI/UX

### Warna Korporat
| Warna | Hex | Penggunaan |
|-------|-----|------------|
| **Navy 900** | `#0A1931` | Primary brand, heading, nav active |
| **Navy 950** | `#060F1E` | Hero background, footer |
| **Emerald 600** | `#059669` | Primary action, accent, success |
| **Emerald 500** | `#10B981` | Hover states, secondary accent |
| **Slate 50-900** | - | Text, borders, backgrounds |

### Font
- **Heading**: Plus Jakarta Sans (400-800)
- **Body**: Inter (400-700)

### Responsivitas
- ✅ Desktop (≥1024px)
- ✅ Laptop (768-1023px)
- ✅ Tablet (640-767px)
- ✅ Mobile (<640px)
- ✅ Navigasi mobile drawer
- ✅ Tabel dengan horizontal scroll
- ✅ Grid responsif (1/2/3/4 kolom)

---

## 📦 Deployment ke Vercel

### Persiapan
1. Push ke GitHub/GitLab/Bitbucket
2. Import project di Vercel
3. Configure Environment Variables:

### Environment Variables Vercel
```env
# Required for Database Mode
DATABASE_URL=postgresql://postgres:password@db.xxx.supabase.co:5432/postgres

# Optional for Supabase Client
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=xxx

# Application
NEXT_PUBLIC_APP_URL=https://your-domain.vercel.app
```

### Build Command
```bash
npm run build
```

### Output Directory
- Next.js otomatis mendeteksi `.next`

### Catatan Deployment
- Mode Local Storage **tidak persist** di Vercel (serverless)
- **WAJIB** konfigurasi DATABASE_URL untuk production
- Local Storage hanya bekerja di browser client, tidak di server

---

## 📁 Struktur Proyek

```
sorong-energi-web-application/
├── .env.example              # Environment variables template
├── .gitignore                # Git ignore rules
├── drizzle.config.json       # Drizzle ORM config
├── next.config.ts            # Next.js config
├── package.json              # Dependencies & scripts
├── postcss.config.mjs        # PostCSS config (Tailwind v4)
├── tsconfig.json             # TypeScript config
├── README.md                 # This file
├── src/
│   ├── app/
│   │   ├── api/health/route.ts    # Health check endpoint
│   │   ├── admin/page.tsx         # CMS Admin page
│   │   ├── globals.css            # Global styles + Tailwind
│   │   ├── layout.tsx             # Root layout
│   │   └── page.tsx               # Home page
│   ├── components/
│   │   ├── AdminApp.tsx           # CMS Admin component
│   │   ├── PublicApp.tsx          # Public website component
│   │   └── chrome.tsx             # Shared UI (Header, Footer, etc)
│   ├── db/
│   │   ├── index.ts               # Database connection (with mock)
│   │   └── schema.ts              # Drizzle schema definitions
│   └── lib/
│       ├── data.ts                # Types, seed data, constants
│       ├── data-adapter.ts        # Modular data access layer
│       └── store.tsx              # React Context + LocalStorage
```

---

## ✅ Checklist Fitur

### Public Website
- [x] Beranda dengan hero, stats, sections
- [x] Tentang Kami lengkap
- [x] Layanan dengan search & filter
- [x] Detail Layanan modal
- [x] Proyek dengan tab status & search
- [x] Detail Proyek modal
- [x] Keberlanjutan (ESG)
- [x] Berita dengan search & filter kategori
- [x] Detail Berita modal
- [x] Kontak dengan form validasi
- [x] Navigasi responsif (mobile drawer)
- [x] Footer dengan link & info
- [x] Simulation banner di semua halaman

### Admin CMS
- [x] Login simulasi
- [x] Dashboard statistik dinamis
- [x] Kelola Layanan (CRUD + search + filter)
- [x] Kelola Proyek (CRUD + search + filter)
- [x] Kelola Berita (CRUD + search + filter)
- [x] Pesan Masuk (view, mark read, delete, reply)
- [x] Validasi form client-side
- [x] Konfirmasi hapus
- [x] Loading state pada submit
- [x] Error handling & notifikasi toast
- [x] Logout
- [x] Reset data ke seed

### Technical
- [x] TypeScript strict mode
- [x] ESLint passing (warnings only for images)
- [x] Build production berhasil
- [x] Turbopack dev server
- [x] Local Storage persistence
- [x] SSR-safe (no localStorage on server)
- [x] Modular data adapter (Supabase ready)
- [x] .gitignore configured
- [x] .env.example documented

---

## ⚠️ Disclaimer Akademik

> **PENTING**: Website ini adalah **prototipe simulasi akademik** untuk keperluan tugas Vibe Coding Assignment.
> 
> - ❌ **BUKAN** website resmi PT. Sorong Energi Tbk.
> - ❌ Seluruh data (nama, alamat, telepon, email, proyek, berita, statistik) adalah **DATA PALSU/SIMULASI**
> - ❌ Gambar menggunakan stock photos dari Pexels (via URL eksternal)
> - ❌ Autentikasi admin menggunakan **hardcoded credentials** — **TIDAK AMAN**
> - ❌ Data disimpan di **Local Storage browser** — tidak persist di server
> - ✅ Dibangun untuk **demonstrasi kemampuan teknis** full-stack development
> - ✅ Arsitektur siap **production** dengan Supabase/PostgreSQL

---

## 📄 Lisensi

Proyek ini dibuat untuk keperluan akademik. Bebas digunakan untuk pembelajaran dan referensi.

---

## 🤝 Kontribusi

Ini adalah proyek tugas akademik individual. Untuk pertanyaan atau masukan, silakan hubungi pengembang.

---

**Dibangun dengan ❤️ menggunakan Next.js, React, TypeScript, Tailwind CSS, dan Drizzle ORM**