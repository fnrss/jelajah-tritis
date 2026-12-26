import bcrypt from 'bcryptjs';
import { env } from '../config/env.js';

/**
 * Data awal realistis dan JUJUR untuk Jelajah Tritis.
 * Tidak mengarang fakta sejarah, nama tokoh nyata, atau statistik resmi.
 * Semua contoh data ditandai dengan is_placeholder: true atau label "[Placeholder]".
 */
export function buildInitialSeedData() {
  const now = new Date().toISOString();
  const passwordHash = bcrypt.hashSync(env.adminPassword, 10);

  return {
    admins: [
      {
        id: 'admin-default',
        email: env.adminEmail.toLowerCase(),
        name: env.adminName,
        password_hash: passwordHash,
        created_at: now,
      },
    ],
    village_profile: {
      id: 'main',
      title: 'Mengenal Sejarah & Asal-Usul Padukuhan Tritis',
      history:
        '[Placeholder — Perlu Verifikasi] Uraian sejarah resmi Padukuhan Tritis, Kalurahan Ngargosari, Kapanewon Samigaluh belum tersedia pada data awal ini.\n\nPengelola website dapat melengkapi bagian ini berdasarkan dokumen resmi kalurahan serta keterangan tokoh masyarakat setempat melalui Dashboard Admin pada menu "Profil Desa".',
      geography:
        'Padukuhan Tritis secara administratif berada di wilayah Kalurahan Ngargosari, Kapanewon Samigaluh, Kabupaten Kulon Progo, Daerah Istimewa Yogyakarta.\n\n[Placeholder — Perlu Verifikasi] Data detail seperti luas wilayah, batas padukuhan, ketinggian mdpl, serta titik koordinat resmi dapat ditambahkan melalui Dashboard Admin.',
      community_life:
        '[Placeholder — Perlu Verifikasi] Gambaran kehidupan sosial masyarakat, aktivitas gotong royong, mata pencaharian utama, dan kelembagaan padukuhan dapat dilengkapi sesuai kondisi aktual di lapangan.\n\nBagian ini dirancang ringkas dan mudah diperbarui kapan saja oleh pengelola desa.',
      potential_summary:
        'Wilayah perbukitan Menoreh di sekitar Kapanewon Samigaluh dikenal dengan suasana alam yang sejuk, lanskap hijau, serta beragam potensi pertanian, kuliner olahan, kerajinan, dan kegiatan budaya masyarakat.\n\n[Placeholder — Perlu Verifikasi] Rincian potensi unggulan khusus Padukuhan Tritis dapat disesuaikan dengan pendataan terbaru warga.',
      administrative_notes:
        'Catatan: Jumlah penduduk, RT/RW, dan data resmi lainnya sengaja belum diisi agar tidak menampilkan informasi yang belum terverifikasi.',
      hero_image_url: '/images/profil-landscape.jpg',
      documentation_images: [
        {
          url: '/images/hero-menoreh.jpg',
          caption: 'Ilustrasi lanskap perbukitan Menoreh pada pagi hari (contoh visual)',
        },
        {
          url: '/images/profil-landscape.jpg',
          caption: 'Ilustrasi jalur pedesaan di kawasan perkebunan (contoh visual)',
        },
        {
          url: '/images/wisata-alam.jpg',
          caption: 'Ilustrasi aliran air alami di kawasan perbukitan (contoh visual)',
        },
      ],
      updated_at: now,
    },
    contact_info: {
      id: 'main',
      manager_name: 'Pengelola Digital Padukuhan Tritis [Placeholder]',
      address:
        'Padukuhan Tritis, Kalurahan Ngargosari, Kapanewon Samigaluh, Kabupaten Kulon Progo, Daerah Istimewa Yogyakarta',
      postal_code: '55673 (Perlu verifikasi)',
      phone: '0812-0000-0000 (Contoh)',
      whatsapp: '6281200000000',
      email: 'pengelola@jelajahtritis.id',
      hours: 'Setiap hari, 08.00 – 16.00 WIB (Contoh)',
      instagram: '@jelajahtritis (Contoh)',
      maps_embed_url:
        'https://www.google.com/maps?q=Dusun+Tritis,Ngargosari,Samigaluh,Kulon+Progo,Yogyakarta&output=embed',
      maps_link_url:
        'https://www.google.com/maps/search/?api=1&query=Dusun+Tritis+Ngargosari+Samigaluh+Kulon+Progo+Yogyakarta',
      is_placeholder: true,
      updated_at: now,
    },
    umkm: [
      {
        id: 'umkm-contoh-kuliner',
        name: 'Olahan Gula & Kopi Tritis [Contoh]',
        category: 'Kuliner',
        owner_name: 'Pengelola Contoh (Belum Terverifikasi)',
        address: 'Padukuhan Tritis, Ngargosari, Samigaluh, Kulon Progo',
        phone: '0812-0000-0001',
        whatsapp: '6281200000001',
        short_description:
          'Contoh tampilan profil UMKM kuliner olahan tradisional berbahan hasil kebun lokal.',
        description:
          'Ini adalah data contoh untuk memperlihatkan bagaimana usaha kuliner masyarakat Padukuhan Tritis akan ditampilkan di website Jelajah Tritis.\n\nPengelola dapat mengganti nama usaha, nama pemilik asli, nomor WhatsApp, deskripsi produksi, serta foto asli produk langsung melalui Dashboard Admin.',
        image_url: '/images/umkm-kuliner.jpg',
        is_featured: true,
        is_placeholder: true,
        created_at: now,
        updated_at: now,
      },
      {
        id: 'umkm-contoh-kerajinan',
        name: 'Anyaman Bambu Warga [Contoh]',
        category: 'Kerajinan',
        owner_name: 'Pengrajin Contoh (Belum Terverifikasi)',
        address: 'Padukuhan Tritis, Ngargosari, Samigaluh, Kulon Progo',
        phone: '0812-0000-0002',
        whatsapp: '6281200000002',
        short_description:
          'Contoh tampilan profil UMKM kerajinan tangan berbahan bambu alami untuk kebutuhan rumah tangga.',
        description:
          'Data ini merupakan placeholder untuk kategori kerajinan lokal.\n\nMelalui halaman ini, calon pembeli maupun wisatawan dapat melihat ragam karya tangan masyarakat, foto detail produk, alamat bengkel kerajinan, serta tombol langsung menuju WhatsApp pengrajin.',
        image_url: '/images/umkm-kerajinan.jpg',
        is_featured: true,
        is_placeholder: true,
        created_at: now,
        updated_at: now,
      },
      {
        id: 'umkm-contoh-pertanian',
        name: 'Hasil Kebun & Rempah Perbukitan [Contoh]',
        category: 'Pertanian',
        owner_name: 'Kelompok Contoh (Belum Terverifikasi)',
        address: 'Padukuhan Tritis, Ngargosari, Samigaluh, Kulon Progo',
        phone: '0812-0000-0003',
        whatsapp: '6281200000003',
        short_description:
          'Contoh tampilan hasil bumi lokal seperti kopi, rempah, dan tanaman pekarangan warga.',
        description:
          'Data ini merupakan contoh kategori pertanian untuk mendokumentasikan hasil kebun masyarakat di sekitar kawasan perbukitan.\n\nSilakan perbarui informasi musim panen, harga, dan kontak pemesanan melalui Dashboard Admin setelah data resmi terkonfirmasi.',
        image_url: '/images/umkm-pertanian.jpg',
        is_featured: true,
        is_placeholder: true,
        created_at: now,
        updated_at: now,
      },
    ],
    umkm_products: [
      {
        id: 'prod-contoh-1',
        umkm_id: 'umkm-contoh-kuliner',
        name: 'Gula Kelapa Cetak [Contoh]',
        price: null,
        unit: 'kg',
        description:
          'Contoh deskripsi produk gula kelapa tradisional yang dapat diolah warga. Silakan isi harga asli dan komposisi produk melalui Dashboard Admin.',
        notes: 'Harga dan ketersediaan merupakan placeholder — konfirmasi langsung kepada pemilik.',
        image_url: '/images/umkm-kuliner.jpg',
        created_at: now,
        updated_at: now,
      },
      {
        id: 'prod-contoh-2',
        umkm_id: 'umkm-contoh-kuliner',
        name: 'Kopi Sangrai Kemasan [Contoh]',
        price: null,
        unit: 'bungkus',
        description:
          'Contoh tampilan produk kopi olahan lokal dalam kemasan. Admin dapat melengkapi informasi jenis biji, tingkat sangrai, berat bersih, dan harga.',
        notes: 'Data contoh untuk katalog awal.',
        image_url: '/images/umkm-kuliner.jpg',
        created_at: now,
        updated_at: now,
      },
      {
        id: 'prod-contoh-3',
        umkm_id: 'umkm-contoh-kerajinan',
        name: 'Wadah Anyaman Bambu [Contoh]',
        price: null,
        unit: 'buah',
        description:
          'Contoh produk kerajinan anyaman bambu serbaguna seperti keranjang dan tampah. Ukuran dan motif dapat disesuaikan dengan data pengrajin.',
        notes: 'Data contoh — silakan unggah foto produk asli.',
        image_url: '/images/umkm-kerajinan.jpg',
        created_at: now,
        updated_at: now,
      },
      {
        id: 'prod-contoh-4',
        umkm_id: 'umkm-contoh-pertanian',
        name: 'Paket Rempah Segar [Contoh]',
        price: null,
        unit: 'paket',
        description:
          'Contoh produk hasil kebun berupa rempah-rempah pilihan seperti jahe, serai, dan cengkih kering sesuai hasil panen warga.',
        notes: 'Harga mengikuti ketersediaan musim panen.',
        image_url: '/images/umkm-pertanian.jpg',
        created_at: now,
        updated_at: now,
      },
    ],
    tourism_destinations: [
      {
        id: 'wisata-contoh-panorama',
        name: 'Titik Panorama Perbukitan [Contoh]',
        category: 'Panorama Bukit',
        location: 'Sekitar Padukuhan Tritis, Ngargosari, Samigaluh',
        short_description:
          'Contoh destinasi panorama alam untuk menikmati udara sejuk dan hamparan hijau Perbukitan Menoreh.',
        description:
          'Ini adalah data contoh destinasi wisata bertema panorama perbukitan. Nama tempat resmi, jalur akses, serta titik koordinat akurat harus diperbarui berdasarkan survei langsung bersama pengelola Padukuhan Tritis.',
        attractions:
          'Pemandangan perbukitan berlapis, udara pagi yang sejuk, serta suasana pedesaan yang tenang untuk bersantai dan berfoto.',
        facilities: [
          'Area parkir (perlu verifikasi)',
          'Spot pandang sederhana (perlu verifikasi)',
          'Jalur jalan kaki (perlu verifikasi)',
        ],
        opening_hours: 'Belum terverifikasi (contoh: pagi hingga sore)',
        ticket_info: 'Belum tersedia — konfirmasi di lokasi',
        maps_url:
          'https://www.google.com/maps/search/?api=1&query=Dusun+Tritis+Ngargosari+Samigaluh+Kulon+Progo+Yogyakarta',
        image_url: '/images/hero-menoreh.jpg',
        gallery_images: ['/images/hero-menoreh.jpg', '/images/profil-landscape.jpg'],
        is_featured: true,
        is_placeholder: true,
        created_at: now,
        updated_at: now,
      },
      {
        id: 'wisata-contoh-aliran',
        name: 'Aliran Air & Rimbun Bambu [Contoh]',
        category: 'Wisata Alam',
        location: 'Kawasan sekitar Ngargosari, Samigaluh',
        short_description:
          'Contoh destinasi wisata alam bernuansa teduh dengan gemericik air jernih dan pepohonan rindang.',
        description:
          'Data ini merupakan placeholder untuk menampilkan kategori wisata alam air/hutan di sekitar Tritis. Silakan lengkapi dengan nama lokasi asli, kondisi keamanan akses, serta informasi pengelola resmi melalui Dashboard Admin.',
        attractions:
          'Aliran air pegunungan yang jernih, batu berlumut alami, rumpun bambu rindang, dan suasana hening khas perdesaan.',
        facilities: ['Jalur alami (perlu verifikasi)', 'Titik istirahat (perlu verifikasi)'],
        opening_hours: 'Belum terverifikasi',
        ticket_info: 'Belum tersedia',
        maps_url:
          'https://www.google.com/maps/search/?api=1&query=Dusun+Tritis+Ngargosari+Samigaluh+Kulon+Progo+Yogyakarta',
        image_url: '/images/wisata-alam.jpg',
        gallery_images: ['/images/wisata-alam.jpg', '/images/profil-landscape.jpg'],
        is_featured: true,
        is_placeholder: true,
        created_at: now,
        updated_at: now,
      },
      {
        id: 'wisata-contoh-susur',
        name: 'Jalur Susur Kebun & Desa [Contoh]',
        category: 'Edukasi',
        location: 'Padukuhan Tritis, Ngargosari, Samigaluh',
        short_description:
          'Contoh rute jalan santai menyusuri jalur pedesaan dan mengenal tanaman perkebunan warga.',
        description:
          'Data ini disiapkan sebagai contoh paket wisata edukasi atau susur desa. Admin dapat mengubah rute, estimasi durasi, dan ketentuan pemandu lokal sesuai kesiapan masyarakat.',
        attractions:
          'Pengenalan tanaman pekarangan dan kebun perbukitan, interaksi ramah dengan warga, serta suasana jalan desa yang asri.',
        facilities: ['Rute pejalan kaki (perlu verifikasi)', 'Pendampingan lokal (opsional)'],
        opening_hours: 'Berdasarkan kesepakatan kunjungan',
        ticket_info: 'Konfirmasi melalui kontak pengelola',
        maps_url:
          'https://www.google.com/maps/search/?api=1&query=Dusun+Tritis+Ngargosari+Samigaluh+Kulon+Progo+Yogyakarta',
        image_url: '/images/profil-landscape.jpg',
        gallery_images: ['/images/profil-landscape.jpg', '/images/umkm-pertanian.jpg'],
        is_featured: true,
        is_placeholder: true,
        created_at: now,
        updated_at: now,
      },
    ],
    culture_items: [
      {
        id: 'budaya-contoh-kesenian',
        name: 'Kesenian Tradisional Jawa [Contoh]',
        category: 'Kesenian Tradisional',
        short_description:
          'Contoh dokumentasi kelompok kesenian tradisional seperti karawitan atau pertunjukan rakyat setempat.',
        description:
          'Bagian ini adalah placeholder untuk memperkenalkan kelompok kesenian tradisional yang aktif di Padukuhan Tritis. Nama kelompok, jumlah anggota, serta jadwal latihan dapat diisi oleh admin sesuai fakta lapangan.',
        history:
          '[Placeholder — Perlu Verifikasi] Latar belakang berdirinya kelompok kesenian ini dapat ditambahkan berdasarkan penuturan sesepuh atau pengurus kesenian setempat.',
        schedule: 'Menyesuaikan agenda latihan / peringatan hari besar',
        location: 'Padukuhan Tritis, Ngargosari',
        event_info:
          'Informasi jadwal pementasan terbuka akan diperbarui melalui Dashboard Admin.',
        image_url: '/images/budaya-seni.jpg',
        gallery_images: ['/images/budaya-seni.jpg'],
        is_placeholder: true,
        created_at: now,
        updated_at: now,
      },
      {
        id: 'budaya-contoh-tradisi',
        name: 'Tradisi Gotong Royong & Kebersamaan [Contoh]',
        category: 'Tradisi Masyarakat',
        short_description:
          'Contoh dokumentasi nilai kerja bakti, musyawarah warga, dan tradisi kebersamaan pedesaan.',
        description:
          'Bagian ini menyoroti pentingnya pelestarian tradisi kebersamaan warga. Pengelola dapat mendokumentasikan nama tradisi lokal yang spesifik di Padukuhan Tritis beserta makna filosofisnya.',
        history:
          '[Placeholder — Perlu Verifikasi] Sejarah dan tata cara pelaksanaan tradisi setempat perlu dikonfirmasi dengan tokoh masyarakat sebelum dipublikasikan secara resmi.',
        schedule: 'Sesuai kesepakatan dan kalender kegiatan padukuhan',
        location: 'Lingkungan Padukuhan Tritis',
        event_info: 'Silakan tambahkan jadwal kegiatan tahunan melalui Dashboard Admin.',
        image_url: '/images/profil-landscape.jpg',
        gallery_images: ['/images/profil-landscape.jpg', '/images/budaya-seni.jpg'],
        is_placeholder: true,
        created_at: now,
        updated_at: now,
      },
      {
        id: 'budaya-contoh-adat',
        name: 'Adat Istiadat & Acara Komunitas [Contoh]',
        category: 'Adat Istiadat',
        short_description:
          'Contoh ruang informasi untuk upacara adat, syukuran hasil bumi, atau agenda kebudayaan lokal.',
        description:
          'Halaman ini disiapkan agar masyarakat dapat mendokumentasikan berbagai adat istiadat dan kegiatan kebudayaan daerah secara rapi untuk generasi mendatang maupun pengunjung.',
        history:
          '[Placeholder — Perlu Verifikasi] Silakan masukkan dokumentasi asli dan sejarah singkat acara adat berdasarkan keterangan resmi desa.',
        schedule: 'Menyesuaikan kalender Jawa / agenda tahunan warga',
        location: 'Padukuhan Tritis, Ngargosari',
        event_info: 'Belum ada jadwal acara terdekat yang dipublikasikan.',
        image_url: '/images/budaya-seni.jpg',
        gallery_images: ['/images/budaya-seni.jpg'],
        is_placeholder: true,
        created_at: now,
        updated_at: now,
      },
    ],
    gallery_items: [
      {
        id: 'galeri-1',
        title: 'Lanskap Pagi Perbukitan Menoreh [Contoh]',
        category: 'Wisata',
        description: 'Ilustrasi suasana pagi yang sejuk di kawasan perbukitan sekitar Tritis.',
        image_url: '/images/hero-menoreh.jpg',
        created_at: now,
        updated_at: now,
      },
      {
        id: 'galeri-2',
        title: 'Gula Kelapa & Kopi Lokal [Contoh]',
        category: 'UMKM',
        description: 'Ilustrasi produk olahan kuliner tradisional milik warga.',
        image_url: '/images/umkm-kuliner.jpg',
        created_at: now,
        updated_at: now,
      },
      {
        id: 'galeri-3',
        title: 'Kesenian Gamelan & Batik [Contoh]',
        category: 'Budaya',
        description: 'Ilustrasi nuansa warisan budaya dan kesenian tradisional Jawa.',
        image_url: '/images/budaya-seni.jpg',
        created_at: now,
        updated_at: now,
      },
      {
        id: 'galeri-4',
        title: 'Anyaman Bambu Pedesaan [Contoh]',
        category: 'UMKM',
        description: 'Ilustrasi kerajinan anyaman bambu hasil kreativitas pengrajin lokal.',
        image_url: '/images/umkm-kerajinan.jpg',
        created_at: now,
        updated_at: now,
      },
      {
        id: 'galeri-5',
        title: 'Aliran Air Alami [Contoh]',
        category: 'Wisata',
        description: 'Ilustrasi suasana alam hijau dan aliran air jernih di kawasan perbukitan.',
        image_url: '/images/wisata-alam.jpg',
        created_at: now,
        updated_at: now,
      },
      {
        id: 'galeri-6',
        title: 'Jalur Pedesaan & Perkebunan [Contoh]',
        category: 'Kegiatan Masyarakat',
        description: 'Ilustrasi akses lingkungan asri yang dilalui masyarakat sehari-hari.',
        image_url: '/images/profil-landscape.jpg',
        created_at: now,
        updated_at: now,
      },
      {
        id: 'galeri-7',
        title: 'Hasil Panen Rempah & Kopi [Contoh]',
        category: 'UMKM',
        description: 'Ilustrasi potensi pertanian dan rempah-rempah khas kawasan perbukitan.',
        image_url: '/images/umkm-pertanian.jpg',
        created_at: now,
        updated_at: now,
      },
    ],
    contact_messages: [],
  };
}
