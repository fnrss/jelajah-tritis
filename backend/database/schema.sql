-- =============================================================================
-- Skema Database PostgreSQL / Supabase untuk Website "Jelajah Tritis"
-- Padukuhan Tritis, Kalurahan Ngargosari, Kapanewon Samigaluh, Kulon Progo, DIY
-- =============================================================================

create extension if not exists "pgcrypto";

-- 1. Tabel Admin
create table if not exists public.admins (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  name text not null,
  password_hash text not null,
  created_at timestamptz not null default now()
);

-- 2. Profil Padukuhan Tritis (singleton id = 'main')
create table if not exists public.village_profile (
  id text primary key default 'main',
  title text not null,
  history text not null,
  geography text not null,
  community_life text not null,
  potential_summary text not null,
  administrative_notes text default '',
  hero_image_url text default '/images/profil-landscape.jpg',
  documentation_images jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

-- 3. Informasi Kontak & Peta (singleton id = 'main')
create table if not exists public.contact_info (
  id text primary key default 'main',
  manager_name text not null,
  address text not null,
  postal_code text default '',
  phone text default '',
  whatsapp text default '',
  email text default '',
  hours text default '',
  instagram text default '',
  maps_embed_url text default '',
  maps_link_url text default '',
  is_placeholder boolean not null default true,
  updated_at timestamptz not null default now()
);

-- 4. UMKM
create table if not exists public.umkm (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null check (category in ('Kuliner', 'Kerajinan', 'Pertanian', 'Lainnya')),
  owner_name text not null,
  address text not null default '',
  phone text default '',
  whatsapp text default '',
  short_description text default '',
  description text not null,
  image_url text default '',
  is_featured boolean not null default false,
  is_placeholder boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 5. Produk UMKM
create table if not exists public.umkm_products (
  id uuid primary key default gen_random_uuid(),
  umkm_id uuid not null references public.umkm(id) on delete cascade,
  name text not null,
  price numeric(12, 2),
  unit text default '',
  description text not null,
  notes text default '',
  image_url text default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 6. Destinasi Wisata
create table if not exists public.tourism_destinations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null check (category in ('Wisata Alam', 'Panorama Bukit', 'Edukasi', 'Lainnya')),
  location text not null,
  short_description text default '',
  description text not null,
  attractions text default '',
  facilities jsonb not null default '[]'::jsonb,
  opening_hours text default '',
  ticket_info text default '',
  maps_url text default '',
  image_url text default '',
  gallery_images jsonb not null default '[]'::jsonb,
  is_featured boolean not null default false,
  is_placeholder boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 7. Budaya & Tradisi
create table if not exists public.culture_items (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null check (
    category in ('Kesenian Tradisional', 'Adat Istiadat', 'Tradisi Masyarakat', 'Kegiatan Kebudayaan')
  ),
  short_description text default '',
  description text not null,
  history text default '',
  schedule text default '',
  location text default '',
  event_info text default '',
  image_url text default '',
  gallery_images jsonb not null default '[]'::jsonb,
  is_placeholder boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 8. Galeri Foto
create table if not exists public.gallery_items (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null check (category in ('UMKM', 'Wisata', 'Budaya', 'Kegiatan Masyarakat')),
  description text default '',
  image_url text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 9. Pesan Pengunjung
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text default '',
  subject text not null,
  message text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

-- Indeks untuk pencarian & performa
create index if not exists idx_umkm_category on public.umkm(category);
create index if not exists idx_umkm_products_umkm_id on public.umkm_products(umkm_id);
create index if not exists idx_tourism_category on public.tourism_destinations(category);
create index if not exists idx_culture_category on public.culture_items(category);
create index if not exists idx_gallery_category on public.gallery_items(category);

-- Catatan Row Level Security (Supabase):
-- Karena backend Express menggunakan SUPABASE_SERVICE_ROLE_KEY, seluruh akses CRUD melewati REST API.
-- Jika ingin mengaktifkan RLS untuk keamanan ekstra:
alter table public.admins enable row level security;
alter table public.village_profile enable row level security;
alter table public.contact_info enable row level security;
alter table public.umkm enable row level security;
alter table public.umkm_products enable row level security;
alter table public.tourism_destinations enable row level security;
alter table public.culture_items enable row level security;
alter table public.gallery_items enable row level security;
alter table public.contact_messages enable row level security;

-- Catatan Supabase Storage:
-- Buat bucket publik bernama "jelajah-tritis" melalui menu Storage di dashboard Supabase
-- agar gambar yang diunggah melalui Dashboard Admin dapat diakses publik.
