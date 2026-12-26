-- =============================================================================
-- Seed Data Awal (Opsional / Placeholder) untuk Supabase "Jelajah Tritis"
-- Jalankan SETELAH backend/database/schema.sql berhasil dieksekusi.
-- =============================================================================

-- 1. Bucket publik Supabase Storage untuk upload gambar
insert into storage.buckets (id, name, public)
values ('jelajah-tritis', 'jelajah-tritis', true)
on conflict (id) do nothing;

-- 2. Akun Admin Pertama (SEGERA ganti email & password di bawah sebelum produksi!)
insert into public.admins (email, name, password_hash)
values (
  'admin@jelajahtritis.id',
  'Admin Jelajah Tritis',
  crypt('TritisAdmin2026!', gen_salt('bf', 10))
)
on conflict (email) do nothing;

-- 3. Profil Padukuhan Tritis (Placeholder — dapat diedit lewat Dashboard Admin)
insert into public.village_profile (
  id,
  title,
  history,
  geography,
  community_life,
  potential_summary,
  administrative_notes,
  hero_image_url,
  documentation_images
)
values (
  'main',
  'Mengenal Sejarah & Asal-Usul Padukuhan Tritis',
  '[Placeholder — Perlu Verifikasi] Uraian sejarah resmi Padukuhan Tritis, Kalurahan Ngargosari, Kapanewon Samigaluh belum tersedia pada data awal ini.

Pengelola website dapat melengkapi bagian ini berdasarkan dokumen resmi kalurahan serta keterangan tokoh masyarakat setempat melalui Dashboard Admin pada menu "Profil Desa".',
  'Padukuhan Tritis secara administratif berada di wilayah Kalurahan Ngargosari, Kapanewon Samigaluh, Kabupaten Kulon Progo, Daerah Istimewa Yogyakarta.

[Placeholder — Perlu Verifikasi] Data detail seperti luas wilayah, batas padukuhan, ketinggian mdpl, serta titik koordinat resmi dapat ditambahkan melalui Dashboard Admin.',
  '[Placeholder — Perlu Verifikasi] Gambaran kehidupan sosial masyarakat, aktivitas gotong royong, mata pencaharian utama, dan kelembagaan padukuhan dapat dilengkapi sesuai kondisi aktual di lapangan.

Bagian ini dirancang ringkas dan mudah diperbarui kapan saja oleh pengelola desa.',
  'Wilayah perbukitan Menoreh di sekitar Kapanewon Samigaluh dikenal dengan suasana alam yang sejuk, lanskap hijau, serta beragam potensi pertanian, kuliner olahan, kerajinan, dan kegiatan budaya masyarakat.

[Placeholder — Perlu Verifikasi] Rincian potensi unggulan khusus Padukuhan Tritis dapat disesuaikan dengan pendataan terbaru warga.',
  'Catatan: Jumlah penduduk, RT/RW, dan data resmi lainnya sengaja belum diisi agar tidak menampilkan informasi yang belum terverifikasi.',
  '/images/profil-landscape.jpg',
  '[
    {"url": "/images/hero-menoreh.jpg", "caption": "Ilustrasi lanskap perbukitan Menoreh pada pagi hari (contoh visual)"},
    {"url": "/images/profil-landscape.jpg", "caption": "Ilustrasi jalur pedesaan di kawasan perkebunan (contoh visual)"},
    {"url": "/images/wisata-alam.jpg", "caption": "Ilustrasi aliran air alami di kawasan perbukitan (contoh visual)"}
  ]'::jsonb
)
on conflict (id) do nothing;

-- 4. Informasi Kontak & Peta (Placeholder)
insert into public.contact_info (
  id,
  manager_name,
  address,
  postal_code,
  phone,
  whatsapp,
  email,
  hours,
  instagram,
  maps_embed_url,
  maps_link_url,
  is_placeholder
)
values (
  'main',
  'Pengelola Digital Padukuhan Tritis [Placeholder]',
  'Padukuhan Tritis, Kalurahan Ngargosari, Kapanewon Samigaluh, Kabupaten Kulon Progo, Daerah Istimewa Yogyakarta',
  '55673 (Perlu verifikasi)',
  '0812-0000-0000 (Contoh)',
  '6281200000000',
  'pengelola@jelajahtritis.id',
  'Setiap hari, 08.00 – 16.00 WIB (Contoh)',
  '@jelajahtritis (Contoh)',
  'https://www.google.com/maps?q=Dusun+Tritis,Ngargosari,Samigaluh,Kulon+Progo,Yogyakarta&output=embed',
  'https://www.google.com/maps/search/?api=1&query=Dusun+Tritis+Ngargosari+Samigaluh+Kulon+Progo+Yogyakarta',
  true
)
on conflict (id) do nothing;

-- 5. Contoh Data UMKM
insert into public.umkm (
  id, name, category, owner_name, address, phone, whatsapp,
  short_description, description, image_url, is_featured, is_placeholder
)
values
  (
    '11111111-1111-4111-8111-111111111101',
    'Olahan Gula & Kopi Tritis [Contoh]',
    'Kuliner',
    'Pengelola Contoh (Belum Terverifikasi)',
    'Padukuhan Tritis, Ngargosari, Samigaluh, Kulon Progo',
    '0812-0000-0001',
    '6281200000001',
    'Contoh tampilan profil UMKM kuliner olahan tradisional berbahan hasil kebun lokal.',
    'Ini adalah data contoh untuk memperlihatkan bagaimana usaha kuliner masyarakat Padukuhan Tritis akan ditampilkan di website Jelajah Tritis. Pengelola dapat mengganti dengan data asli melalui Dashboard Admin.',
    '/images/umkm-kuliner.jpg',
    true,
    true
  ),
  (
    '11111111-1111-4111-8111-111111111102',
    'Anyaman Bambu Warga [Contoh]',
    'Kerajinan',
    'Pengrajin Contoh (Belum Terverifikasi)',
    'Padukuhan Tritis, Ngargosari, Samigaluh, Kulon Progo',
    '0812-0000-0002',
    '6281200000002',
    'Contoh tampilan profil UMKM kerajinan tangan berbahan bambu alami untuk kebutuhan rumah tangga.',
    'Data ini merupakan placeholder untuk kategori kerajinan lokal. Pengelola dapat memperbarui nama, alamat, dan foto asli produk melalui Dashboard Admin.',
    '/images/umkm-kerajinan.jpg',
    true,
    true
  ),
  (
    '11111111-1111-4111-8111-111111111103',
    'Hasil Kebun & Rempah Perbukitan [Contoh]',
    'Pertanian',
    'Kelompok Contoh (Belum Terverifikasi)',
    'Padukuhan Tritis, Ngargosari, Samigaluh, Kulon Progo',
    '0812-0000-0003',
    '6281200000003',
    'Contoh tampilan hasil bumi lokal seperti kopi, rempah, dan tanaman pekarangan warga.',
    'Data ini merupakan contoh kategori pertanian untuk mendokumentasikan hasil kebun masyarakat. Silakan perbarui melalui Dashboard Admin setelah data resmi terkonfirmasi.',
    '/images/umkm-pertanian.jpg',
    true,
    true
  )
on conflict (id) do nothing;

-- 6. Contoh Produk UMKM
insert into public.umkm_products (id, umkm_id, name, price, unit, description, notes, image_url)
values
  (
    '22222222-2222-4222-8222-222222222201',
    '11111111-1111-4111-8111-111111111101',
    'Gula Kelapa Cetak [Contoh]',
    null,
    'kg',
    'Contoh deskripsi produk gula kelapa tradisional yang dapat diolah warga. Silakan isi harga asli melalui Dashboard Admin.',
    'Harga dan ketersediaan merupakan placeholder — konfirmasi langsung kepada pemilik.',
    '/images/umkm-kuliner.jpg'
  ),
  (
    '22222222-2222-4222-8222-222222222202',
    '11111111-1111-4111-8111-111111111101',
    'Kopi Sangrai Kemasan [Contoh]',
    null,
    'bungkus',
    'Contoh tampilan produk kopi olahan lokal dalam kemasan. Admin dapat melengkapi berat bersih dan harga.',
    'Data contoh untuk katalog awal.',
    '/images/umkm-kuliner.jpg'
  ),
  (
    '22222222-2222-4222-8222-222222222203',
    '11111111-1111-4111-8111-111111111102',
    'Wadah Anyaman Bambu [Contoh]',
    null,
    'buah',
    'Contoh produk kerajinan anyaman bambu serbaguna seperti keranjang dan tampah.',
    'Data contoh — silakan unggah foto produk asli.',
    '/images/umkm-kerajinan.jpg'
  ),
  (
    '22222222-2222-4222-8222-222222222204',
    '11111111-1111-4111-8111-111111111103',
    'Paket Rempah Segar [Contoh]',
    null,
    'paket',
    'Contoh produk hasil kebun berupa rempah-rempah pilihan sesuai hasil panen warga.',
    'Harga mengikuti ketersediaan musim panen.',
    '/images/umkm-pertanian.jpg'
  )
on conflict (id) do nothing;

-- 7. Contoh Destinasi Wisata
insert into public.tourism_destinations (
  id, name, category, location, short_description, description, attractions,
  facilities, opening_hours, ticket_info, maps_url, image_url, gallery_images,
  is_featured, is_placeholder
)
values
  (
    '33333333-3333-4333-8333-333333333301',
    'Titik Panorama Perbukitan [Contoh]',
    'Panorama Bukit',
    'Sekitar Padukuhan Tritis, Ngargosari, Samigaluh',
    'Contoh destinasi panorama alam untuk menikmati udara sejuk dan hamparan hijau Perbukitan Menoreh.',
    'Ini adalah data contoh destinasi wisata bertema panorama perbukitan. Nama tempat resmi, jalur akses, serta titik koordinat akurat perlu diperbarui melalui Dashboard Admin.',
    'Pemandangan perbukitan berlapis, udara pagi yang sejuk, serta suasana pedesaan yang tenang.',
    '["Area parkir (perlu verifikasi)", "Spot pandang sederhana (perlu verifikasi)", "Jalur jalan kaki (perlu verifikasi)"]'::jsonb,
    'Belum terverifikasi (contoh: pagi hingga sore)',
    'Belum tersedia — konfirmasi di lokasi',
    'https://www.google.com/maps/search/?api=1&query=Dusun+Tritis+Ngargosari+Samigaluh+Kulon+Progo+Yogyakarta',
    '/images/hero-menoreh.jpg',
    '["/images/hero-menoreh.jpg", "/images/profil-landscape.jpg"]'::jsonb,
    true,
    true
  ),
  (
    '33333333-3333-4333-8333-333333333302',
    'Aliran Air & Rimbun Bambu [Contoh]',
    'Wisata Alam',
    'Kawasan sekitar Ngargosari, Samigaluh',
    'Contoh destinasi wisata alam bernuansa teduh dengan gemericik air jernih dan pepohonan rindang.',
    'Data ini merupakan placeholder untuk kategori wisata alam air/hutan di sekitar Tritis.',
    'Aliran air pegunungan yang jernih, batu berlumut alami, rumpun bambu rindang, dan suasana hening khas perdesaan.',
    '["Jalur alami (perlu verifikasi)", "Titik istirahat (perlu verifikasi)"]'::jsonb,
    'Belum terverifikasi',
    'Belum tersedia',
    'https://www.google.com/maps/search/?api=1&query=Dusun+Tritis+Ngargosari+Samigaluh+Kulon+Progo+Yogyakarta',
    '/images/wisata-alam.jpg',
    '["/images/wisata-alam.jpg", "/images/profil-landscape.jpg"]'::jsonb,
    true,
    true
  ),
  (
    '33333333-3333-4333-8333-333333333303',
    'Jalur Susur Kebun & Desa [Contoh]',
    'Edukasi',
    'Padukuhan Tritis, Ngargosari, Samigaluh',
    'Contoh rute jalan santai menyusuri jalur pedesaan dan mengenal tanaman perkebunan warga.',
    'Data ini disiapkan sebagai contoh paket wisata edukasi atau susur desa.',
    'Pengenalan tanaman pekarangan dan kebun perbukitan, interaksi ramah dengan warga, serta suasana jalan desa yang asri.',
    '["Rute pejalan kaki (perlu verifikasi)", "Pendampingan lokal (opsional)"]'::jsonb,
    'Berdasarkan kesepakatan kunjungan',
    'Konfirmasi melalui kontak pengelola',
    'https://www.google.com/maps/search/?api=1&query=Dusun+Tritis+Ngargosari+Samigaluh+Kulon+Progo+Yogyakarta',
    '/images/profil-landscape.jpg',
    '["/images/profil-landscape.jpg", "/images/umkm-pertanian.jpg"]'::jsonb,
    true,
    true
  )
on conflict (id) do nothing;

-- 8. Contoh Data Budaya & Tradisi
insert into public.culture_items (
  id, name, category, short_description, description, history, schedule,
  location, event_info, image_url, gallery_images, is_placeholder
)
values
  (
    '44444444-4444-4444-8444-444444444401',
    'Kesenian Tradisional Jawa [Contoh]',
    'Kesenian Tradisional',
    'Contoh dokumentasi kelompok kesenian tradisional seperti karawitan atau pertunjukan rakyat setempat.',
    'Bagian ini adalah placeholder untuk memperkenalkan kelompok kesenian tradisional yang aktif di Padukuhan Tritis.',
    '[Placeholder — Perlu Verifikasi] Latar belakang berdirinya kelompok kesenian ini dapat ditambahkan berdasarkan penuturan sesepuh atau pengurus kesenian setempat.',
    'Menyesuaikan agenda latihan / peringatan hari besar',
    'Padukuhan Tritis, Ngargosari',
    'Informasi jadwal pementasan terbuka akan diperbarui melalui Dashboard Admin.',
    '/images/budaya-seni.jpg',
    '["/images/budaya-seni.jpg"]'::jsonb,
    true
  ),
  (
    '44444444-4444-4444-8444-444444444402',
    'Tradisi Gotong Royong & Kebersamaan [Contoh]',
    'Tradisi Masyarakat',
    'Contoh dokumentasi nilai kerja bakti, musyawarah warga, dan tradisi kebersamaan pedesaan.',
    'Bagian ini menyoroti pentingnya pelestarian tradisi kebersamaan warga.',
    '[Placeholder — Perlu Verifikasi] Sejarah dan tata cara pelaksanaan tradisi setempat perlu dikonfirmasi dengan tokoh masyarakat.',
    'Sesuai kesepakatan dan kalender kegiatan padukuhan',
    'Lingkungan Padukuhan Tritis',
    'Silakan tambahkan jadwal kegiatan tahunan melalui Dashboard Admin.',
    '/images/profil-landscape.jpg',
    '["/images/profil-landscape.jpg", "/images/budaya-seni.jpg"]'::jsonb,
    true
  ),
  (
    '44444444-4444-4444-8444-444444444403',
    'Adat Istiadat & Acara Komunitas [Contoh]',
    'Adat Istiadat',
    'Contoh ruang informasi untuk upacara adat, syukuran hasil bumi, atau agenda kebudayaan lokal.',
    'Halaman ini disiapkan agar masyarakat dapat mendokumentasikan berbagai adat istiadat dan kegiatan kebudayaan daerah secara rapi.',
    '[Placeholder — Perlu Verifikasi] Silakan masukkan dokumentasi asli dan sejarah singkat acara adat berdasarkan keterangan resmi desa.',
    'Menyesuaikan kalender Jawa / agenda tahunan warga',
    'Padukuhan Tritis, Ngargosari',
    'Belum ada jadwal acara terdekat yang dipublikasikan.',
    '/images/budaya-seni.jpg',
    '["/images/budaya-seni.jpg"]'::jsonb,
    true
  )
on conflict (id) do nothing;

-- 9. Contoh Galeri Foto
insert into public.gallery_items (id, title, category, description, image_url)
values
  ('55555555-5555-4555-8555-555555555501', 'Lanskap Pagi Perbukitan Menoreh [Contoh]', 'Wisata', 'Ilustrasi suasana pagi yang sejuk di kawasan perbukitan sekitar Tritis.', '/images/hero-menoreh.jpg'),
  ('55555555-5555-4555-8555-555555555502', 'Gula Kelapa & Kopi Lokal [Contoh]', 'UMKM', 'Ilustrasi produk olahan kuliner tradisional milik warga.', '/images/umkm-kuliner.jpg'),
  ('55555555-5555-4555-8555-555555555503', 'Kesenian Gamelan & Batik [Contoh]', 'Budaya', 'Ilustrasi nuansa warisan budaya dan kesenian tradisional Jawa.', '/images/budaya-seni.jpg'),
  ('55555555-5555-4555-8555-555555555504', 'Anyaman Bambu Pedesaan [Contoh]', 'UMKM', 'Ilustrasi kerajinan anyaman bambu hasil kreativitas pengrajin lokal.', '/images/umkm-kerajinan.jpg'),
  ('55555555-5555-4555-8555-555555555505', 'Aliran Air Alami [Contoh]', 'Wisata', 'Ilustrasi suasana alam hijau dan aliran air jernih di kawasan perbukitan.', '/images/wisata-alam.jpg'),
  ('55555555-5555-4555-8555-555555555506', 'Jalur Pedesaan & Perkebunan [Contoh]', 'Kegiatan Masyarakat', 'Ilustrasi akses lingkungan asri yang dilalui masyarakat sehari-hari.', '/images/profil-landscape.jpg'),
  ('55555555-5555-4555-8555-555555555507', 'Hasil Panen Rempah & Kopi [Contoh]', 'UMKM', 'Ilustrasi potensi pertanian dan rempah-rempah khas kawasan perbukitan.', '/images/umkm-pertanian.jpg')
on conflict (id) do nothing;
