# Jelajah Tritis

Website profil dan potensi desa untuk **Padukuhan Tritis, Kalurahan Ngargosari, Kapanewon Samigaluh, Kabupaten Kulon Progo, Daerah Istimewa Yogyakarta**.

## Fitur Utama

### Halaman Pengunjung
- **Beranda** — Hero landscape Perbukitan Menoreh, pengenalan singkat Tritis, 3 kategori unggulan (UMKM, Wisata, Budaya), rekomendasi potensi lokal, pratinjau galeri foto, dan footer lengkap.
- **Profil Padukuhan** — Sejarah singkat, letak geografis, kehidupan masyarakat, potensi alam & sosial, serta dokumentasi wilayah.
- **Katalog UMKM** — Kartu UMKM, pencarian, filter kategori, halaman detail UMKM (pemilik, alamat, deskripsi, daftar produk, tombol WhatsApp), dan halaman detail produk.
- **Destinasi Wisata** — Rekomendasi wisata unggulan, pencarian & filter, detail destinasi (daya tarik, fasilitas, jam operasional, galeri foto, petunjuk arah Google Maps).
- **Budaya & Tradisi** — Kesenian tradisional, adat istiadat, tradisi masyarakat, kegiatan kebudayaan, sejarah singkat, dan galeri dokumentasi.
- **Galeri Foto** — Layout masonry dengan filter (Semua, UMKM, Wisata, Budaya, Kegiatan Masyarakat) dan lightbox.
- **Kontak** — Alamat wilayah, kontak pengelola, tombol WhatsApp, embed Google Maps, dan formulir pesan dengan validasi.

### Dashboard Admin (`/admin`)
- Autentikasi login admin (JWT + bcrypt).
- Ringkasan jumlah UMKM, produk, wisata, budaya, galeri, dan pesan belum dibaca.
- CRUD penuh dengan pencarian, form validasi, upload gambar, dan modal konfirmasi hapus untuk:
  - Data UMKM
  - Produk UMKM
  - Destinasi Wisata
  - Budaya & Tradisi
  - Galeri Foto
  - Profil Desa & Informasi Kontak
  - Kotak Masuk Pesan Pengunjung

## Teknologi
- **Frontend:** React.js (Vite), Tailwind CSS, React Router, Lucide Icons
- **Backend:** Node.js, Express.js, REST API, JWT, Multer
- **Database & Storage:** Supabase (PostgreSQL + Storage) — otomatis menggunakan penyimpanan lokal persisten (`backend/data/store.json` & `backend/uploads/`) apabila kredensial Supabase belum diisi.

## Struktur Folder
```text
d:\web tritis/
├── frontend/
│   ├── public/images/         # Aset visual alam, UMKM, wisata, & budaya
│   └── src/
│       ├── components/        # Komponen reusable (common, layout, admin)
│       ├── context/           # AuthContext, SiteContext, ToastContext
│       ├── pages/             # Halaman public & admin
│       ├── services/          # Layanan REST API
│       └── utils/             # Formatter & konstanta kategori
└── backend/
    ├── database/
    │   └── schema.sql         # Skema PostgreSQL / Supabase
    └── src/
        ├── config/            # env.js, supabase.js
        ├── db/                # seedData.js, repository.js
        ├── middleware/        # auth.js, upload.js
        ├── routes/            # api.js
        └── server.js
```

## Menjalankan secara Lokal

### 1. Jalankan Backend
```powershell
cd "d:\web tritis\backend"
npm run dev
```
Server berjalan di `http://localhost:5000`.

### 2. Jalankan Frontend (terminal terpisah)
```powershell
cd "d:\web tritis\frontend"
npm run dev
```
Website dapat dibuka di `http://localhost:5173`.

### 3. Login Admin Bawaan (Mode Lokal)
- **URL:** `http://localhost:5173/admin/login`
- **Email:** `admin@jelajahtritis.id`
- **Password:** `TritisAdmin2026!`

> **Penting:** Segera ubah `JWT_SECRET`, `ADMIN_EMAIL`, dan `ADMIN_PASSWORD` di `backend/.env` sebelum publikasi.

## Menghubungkan ke Supabase (Produksi)
1. Buat project baru di Supabase.
2. Buka **SQL Editor**, lalu jalankan isi file `backend/database/schema.sql`.
3. Buka **Storage**, buat bucket publik bernama `jelajah-tritis`.
4. Isi `SUPABASE_URL` dan `SUPABASE_SERVICE_ROLE_KEY` pada `backend/.env`.
5. Tambahkan baris admin pertama ke tabel `public.admins` (password di-hash menggunakan bcrypt).
6. Restart backend — mode penyimpanan otomatis beralih ke **Supabase PostgreSQL & Storage**.

## Catatan Data
Sesuai prinsip transparansi informasi, **tidak ada fakta sejarah, nama tokoh, statistik resmi, atau jumlah UMKM yang dikarang**. Data awal yang disertakan berlabel jelas sebagai `[Contoh]` / `[Placeholder — Perlu Verifikasi]` dan siap diperbarui melalui Dashboard Admin.
