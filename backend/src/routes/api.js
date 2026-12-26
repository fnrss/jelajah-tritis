import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import express from 'express';
import bcrypt from 'bcryptjs';
import { env, isSupabaseConfigured } from '../config/env.js';
import { supabase } from '../config/supabase.js';
import { repository, getStorageModeLabel } from '../db/repository.js';
import { requireAdmin, signAdminToken } from '../middleware/auth.js';
import { uploadMiddleware } from '../middleware/upload.js';

const router = express.Router();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const UPLOADS_DIR = path.resolve(__dirname, '../../uploads');

const wrap = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

// =============================================================================
// Health & Public Summary
// =============================================================================
router.get('/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'Jelajah Tritis API',
    storage_mode: getStorageModeLabel(),
    timestamp: new Date().toISOString(),
  });
});

router.get(
  '/public/summary',
  wrap(async (_req, res) => {
    const [umkm, tourism, culture, gallery] = await Promise.all([
      repository.listUmkm(),
      repository.listTourism(),
      repository.listCulture(),
      repository.listGallery(),
    ]);

    res.json({
      data: {
        counts: {
          umkm: umkm.length,
          tourism: tourism.length,
          culture: culture.length,
          gallery: gallery.length,
        },
        featured_umkm: umkm.filter((i) => i.is_featured).slice(0, 3).length
          ? umkm.filter((i) => i.is_featured).slice(0, 3)
          : umkm.slice(0, 3),
        featured_tourism: tourism.filter((i) => i.is_featured).slice(0, 3).length
          ? tourism.filter((i) => i.is_featured).slice(0, 3)
          : tourism.slice(0, 3),
        featured_culture: culture.slice(0, 3),
        gallery_preview: gallery.slice(0, 6),
      },
    });
  })
);

// =============================================================================
// Auth Admin
// =============================================================================
router.post(
  '/auth/login',
  wrap(async (req, res) => {
    const { email, password } = req.body || {};
    if (!email || !password) {
      return res.status(400).json({ message: 'Email dan kata sandi wajib diisi.' });
    }

    const admin = await repository.findAdminByEmail(email);
    if (!admin) {
      return res.status(401).json({ message: 'Email atau kata sandi tidak sesuai.' });
    }

    const valid = await bcrypt.compare(password, admin.password_hash);
    if (!valid) {
      return res.status(401).json({ message: 'Email atau kata sandi tidak sesuai.' });
    }

    const token = signAdminToken(admin);
    return res.json({
      token,
      admin: { id: admin.id, email: admin.email, name: admin.name },
    });
  })
);

router.get(
  '/auth/me',
  requireAdmin,
  wrap(async (req, res) => {
    const admin = await repository.findAdminById(req.admin.id);
    if (!admin) {
      return res.status(401).json({ message: 'Akun admin tidak ditemukan.' });
    }
    return res.json({ data: admin });
  })
);

// =============================================================================
// Admin Stats
// =============================================================================
router.get(
  '/admin/stats',
  requireAdmin,
  wrap(async (_req, res) => {
    const [umkm, products, tourism, culture, gallery, messages] = await Promise.all([
      repository.listUmkm(),
      repository.listProducts(),
      repository.listTourism(),
      repository.listCulture(),
      repository.listGallery(),
      repository.listMessages(),
    ]);

    res.json({
      data: {
        storage_mode: getStorageModeLabel(),
        counts: {
          umkm: umkm.length,
          products: products.length,
          tourism: tourism.length,
          culture: culture.length,
          gallery: gallery.length,
          messages: messages.length,
          unread_messages: messages.filter((m) => !m.is_read).length,
        },
        recent_messages: messages.slice(0, 5),
      },
    });
  })
);

// =============================================================================
// Upload Gambar (Supabase Storage atau Disk Lokal Fallback)
// =============================================================================
router.post(
  '/upload',
  requireAdmin,
  uploadMiddleware.single('image'),
  wrap(async (req, res) => {
    if (!req.file) {
      return res.status(400).json({ message: 'File gambar tidak ditemukan.' });
    }

    const folder = String(req.body?.folder || 'general').replace(/[^a-zA-Z0-9_-]/g, '');
    const ext = path.extname(req.file.originalname || '').toLowerCase() || '.jpg';
    const fileName = `${Date.now()}-${crypto.randomBytes(6).toString('hex')}${ext}`;

    if (isSupabaseConfigured) {
      const storagePath = `${folder}/${fileName}`;
      const { error } = await supabase.storage
        .from(env.supabaseBucket)
        .upload(storagePath, req.file.buffer, {
          contentType: req.file.mimetype,
          upsert: false,
        });
      if (error) {
        return res.status(500).json({ message: `Gagal mengunggah ke Supabase Storage: ${error.message}` });
      }
      const { data: pub } = supabase.storage.from(env.supabaseBucket).getPublicUrl(storagePath);
      return res.status(201).json({ url: pub.publicUrl, storage: 'supabase' });
    }

    const targetDir = path.join(UPLOADS_DIR, folder);
    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true });
    }
    const targetFile = path.join(targetDir, fileName);
    fs.writeFileSync(targetFile, req.file.buffer);
    return res.status(201).json({ url: `/uploads/${folder}/${fileName}`, storage: 'local' });
  })
);

// =============================================================================
// Profil Desa
// =============================================================================
router.get(
  '/profile',
  wrap(async (_req, res) => {
    const data = await repository.getProfile();
    res.json({ data });
  })
);

router.put(
  '/profile',
  requireAdmin,
  wrap(async (req, res) => {
    const {
      title,
      history,
      geography,
      community_life,
      potential_summary,
      administrative_notes,
      hero_image_url,
      documentation_images,
    } = req.body || {};

    if (!history || !geography) {
      return res.status(400).json({ message: 'Sejarah singkat dan letak geografis wajib diisi.' });
    }

    const updated = await repository.updateProfile({
      title: String(title || 'Mengenal Padukuhan Tritis').trim(),
      history: String(history).trim(),
      geography: String(geography).trim(),
      community_life: String(community_life || '').trim(),
      potential_summary: String(potential_summary || '').trim(),
      administrative_notes: String(administrative_notes || '').trim(),
      hero_image_url: String(hero_image_url || '/images/profil-landscape.jpg').trim(),
      documentation_images: Array.isArray(documentation_images) ? documentation_images : [],
    });
    res.json({ data: updated, message: 'Profil desa berhasil diperbarui.' });
  })
);

// =============================================================================
// Informasi Kontak
// =============================================================================
router.get(
  '/contact',
  wrap(async (_req, res) => {
    const data = await repository.getContact();
    res.json({ data });
  })
);

router.put(
  '/contact',
  requireAdmin,
  wrap(async (req, res) => {
    const {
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
      is_placeholder,
    } = req.body || {};

    if (!address || !String(address).trim()) {
      return res.status(400).json({ message: 'Alamat wilayah wajib diisi.' });
    }

    const updated = await repository.updateContact({
      manager_name: String(manager_name || '').trim(),
      address: String(address).trim(),
      postal_code: String(postal_code || '').trim(),
      phone: String(phone || '').trim(),
      whatsapp: String(whatsapp || '').trim(),
      email: String(email || '').trim(),
      hours: String(hours || '').trim(),
      instagram: String(instagram || '').trim(),
      maps_embed_url: String(maps_embed_url || '').trim(),
      maps_link_url: String(maps_link_url || '').trim(),
      is_placeholder: Boolean(is_placeholder),
    });
    res.json({ data: updated, message: 'Informasi kontak berhasil diperbarui.' });
  })
);

// =============================================================================
// UMKM
// =============================================================================
router.get(
  '/umkm',
  wrap(async (req, res) => {
    const data = await repository.listUmkm({
      search: String(req.query.search || ''),
      category: String(req.query.category || ''),
      featured: req.query.featured === 'true',
    });
    res.json({ data });
  })
);

router.get(
  '/umkm/:id',
  wrap(async (req, res) => {
    const item = await repository.getUmkmById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Data UMKM tidak ditemukan.' });
    res.json({ data: item });
  })
);

router.post(
  '/umkm',
  requireAdmin,
  wrap(async (req, res) => {
    const b = req.body || {};
    if (!b.name?.trim() || !b.owner_name?.trim() || !b.description?.trim()) {
      return res
        .status(400)
        .json({ message: 'Nama UMKM, nama pemilik, dan deskripsi wajib diisi.' });
    }
    const created = await repository.createUmkm({
      name: b.name.trim(),
      category: ['Kuliner', 'Kerajinan', 'Pertanian', 'Lainnya'].includes(b.category)
        ? b.category
        : 'Lainnya',
      owner_name: b.owner_name.trim(),
      address: String(b.address || '').trim(),
      phone: String(b.phone || '').trim(),
      whatsapp: String(b.whatsapp || '').trim(),
      short_description: String(b.short_description || '').trim(),
      description: b.description.trim(),
      image_url: String(b.image_url || '/images/umkm-kuliner.jpg').trim(),
      is_featured: Boolean(b.is_featured),
      is_placeholder: Boolean(b.is_placeholder),
    });
    res.status(201).json({ data: created });
  })
);

router.put(
  '/umkm/:id',
  requireAdmin,
  wrap(async (req, res) => {
    const b = req.body || {};
    if (!b.name?.trim() || !b.owner_name?.trim() || !b.description?.trim()) {
      return res
        .status(400)
        .json({ message: 'Nama UMKM, nama pemilik, dan deskripsi wajib diisi.' });
    }
    const updated = await repository.updateUmkm(req.params.id, {
      name: b.name.trim(),
      category: ['Kuliner', 'Kerajinan', 'Pertanian', 'Lainnya'].includes(b.category)
        ? b.category
        : 'Lainnya',
      owner_name: b.owner_name.trim(),
      address: String(b.address || '').trim(),
      phone: String(b.phone || '').trim(),
      whatsapp: String(b.whatsapp || '').trim(),
      short_description: String(b.short_description || '').trim(),
      description: b.description.trim(),
      image_url: String(b.image_url || '/images/umkm-kuliner.jpg').trim(),
      is_featured: Boolean(b.is_featured),
      is_placeholder: Boolean(b.is_placeholder),
    });
    if (!updated) return res.status(404).json({ message: 'Data UMKM tidak ditemukan.' });
    res.json({ data: updated });
  })
);

router.delete(
  '/umkm/:id',
  requireAdmin,
  wrap(async (req, res) => {
    const ok = await repository.deleteUmkm(req.params.id);
    if (!ok) return res.status(404).json({ message: 'Data UMKM tidak ditemukan.' });
    res.json({ message: 'Data UMKM berhasil dihapus.' });
  })
);

// =============================================================================
// Produk UMKM
// =============================================================================
router.get(
  '/products',
  wrap(async (req, res) => {
    const data = await repository.listProducts({
      umkmId: String(req.query.umkm_id || ''),
      search: String(req.query.search || ''),
    });
    res.json({ data });
  })
);

router.get(
  '/products/:id',
  wrap(async (req, res) => {
    const item = await repository.getProductById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Produk tidak ditemukan.' });
    res.json({ data: item });
  })
);

router.post(
  '/products',
  requireAdmin,
  wrap(async (req, res) => {
    const b = req.body || {};
    if (!b.umkm_id || !b.name?.trim() || !b.description?.trim()) {
      return res
        .status(400)
        .json({ message: 'UMKM pemilik, nama produk, dan deskripsi wajib diisi.' });
    }
    const created = await repository.createProduct({
      umkm_id: b.umkm_id,
      name: b.name.trim(),
      price: b.price === null || b.price === undefined || b.price === '' ? null : Number(b.price),
      unit: String(b.unit || '').trim(),
      description: b.description.trim(),
      notes: String(b.notes || '').trim(),
      image_url: String(b.image_url || '/images/umkm-kuliner.jpg').trim(),
    });
    res.status(201).json({ data: created });
  })
);

router.put(
  '/products/:id',
  requireAdmin,
  wrap(async (req, res) => {
    const b = req.body || {};
    if (!b.umkm_id || !b.name?.trim() || !b.description?.trim()) {
      return res
        .status(400)
        .json({ message: 'UMKM pemilik, nama produk, dan deskripsi wajib diisi.' });
    }
    const updated = await repository.updateProduct(req.params.id, {
      umkm_id: b.umkm_id,
      name: b.name.trim(),
      price: b.price === null || b.price === undefined || b.price === '' ? null : Number(b.price),
      unit: String(b.unit || '').trim(),
      description: b.description.trim(),
      notes: String(b.notes || '').trim(),
      image_url: String(b.image_url || '/images/umkm-kuliner.jpg').trim(),
    });
    if (!updated) return res.status(404).json({ message: 'Produk tidak ditemukan.' });
    res.json({ data: updated });
  })
);

router.delete(
  '/products/:id',
  requireAdmin,
  wrap(async (req, res) => {
    const ok = await repository.deleteProduct(req.params.id);
    if (!ok) return res.status(404).json({ message: 'Produk tidak ditemukan.' });
    res.json({ message: 'Produk berhasil dihapus.' });
  })
);

// =============================================================================
// Wisata
// =============================================================================
router.get(
  '/tourism',
  wrap(async (req, res) => {
    const data = await repository.listTourism({
      search: String(req.query.search || ''),
      category: String(req.query.category || ''),
      featured: req.query.featured === 'true',
    });
    res.json({ data });
  })
);

router.get(
  '/tourism/:id',
  wrap(async (req, res) => {
    const item = await repository.getTourismById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Destinasi wisata tidak ditemukan.' });
    res.json({ data: item });
  })
);

router.post(
  '/tourism',
  requireAdmin,
  wrap(async (req, res) => {
    const b = req.body || {};
    if (!b.name?.trim() || !b.location?.trim() || !b.description?.trim()) {
      return res
        .status(400)
        .json({ message: 'Nama destinasi, lokasi, dan deskripsi wajib diisi.' });
    }
    const created = await repository.createTourism({
      name: b.name.trim(),
      category: ['Wisata Alam', 'Panorama Bukit', 'Edukasi', 'Lainnya'].includes(b.category)
        ? b.category
        : 'Wisata Alam',
      location: b.location.trim(),
      short_description: String(b.short_description || '').trim(),
      description: b.description.trim(),
      attractions: String(b.attractions || '').trim(),
      facilities: Array.isArray(b.facilities)
        ? b.facilities
        : String(b.facilities || '')
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean),
      opening_hours: String(b.opening_hours || '').trim(),
      ticket_info: String(b.ticket_info || '').trim(),
      maps_url: String(b.maps_url || '').trim(),
      image_url: String(b.image_url || '/images/wisata-alam.jpg').trim(),
      gallery_images: Array.isArray(b.gallery_images) ? b.gallery_images : [],
      is_featured: Boolean(b.is_featured),
      is_placeholder: Boolean(b.is_placeholder),
    });
    res.status(201).json({ data: created });
  })
);

router.put(
  '/tourism/:id',
  requireAdmin,
  wrap(async (req, res) => {
    const b = req.body || {};
    if (!b.name?.trim() || !b.location?.trim() || !b.description?.trim()) {
      return res
        .status(400)
        .json({ message: 'Nama destinasi, lokasi, dan deskripsi wajib diisi.' });
    }
    const updated = await repository.updateTourism(req.params.id, {
      name: b.name.trim(),
      category: ['Wisata Alam', 'Panorama Bukit', 'Edukasi', 'Lainnya'].includes(b.category)
        ? b.category
        : 'Wisata Alam',
      location: b.location.trim(),
      short_description: String(b.short_description || '').trim(),
      description: b.description.trim(),
      attractions: String(b.attractions || '').trim(),
      facilities: Array.isArray(b.facilities)
        ? b.facilities
        : String(b.facilities || '')
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean),
      opening_hours: String(b.opening_hours || '').trim(),
      ticket_info: String(b.ticket_info || '').trim(),
      maps_url: String(b.maps_url || '').trim(),
      image_url: String(b.image_url || '/images/wisata-alam.jpg').trim(),
      gallery_images: Array.isArray(b.gallery_images) ? b.gallery_images : [],
      is_featured: Boolean(b.is_featured),
      is_placeholder: Boolean(b.is_placeholder),
    });
    if (!updated) return res.status(404).json({ message: 'Destinasi wisata tidak ditemukan.' });
    res.json({ data: updated });
  })
);

router.delete(
  '/tourism/:id',
  requireAdmin,
  wrap(async (req, res) => {
    const ok = await repository.deleteTourism(req.params.id);
    if (!ok) return res.status(404).json({ message: 'Destinasi wisata tidak ditemukan.' });
    res.json({ message: 'Destinasi wisata berhasil dihapus.' });
  })
);

// =============================================================================
// Budaya
// =============================================================================
router.get(
  '/culture',
  wrap(async (req, res) => {
    const data = await repository.listCulture({
      search: String(req.query.search || ''),
      category: String(req.query.category || ''),
    });
    res.json({ data });
  })
);

router.get(
  '/culture/:id',
  wrap(async (req, res) => {
    const item = await repository.getCultureById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Data budaya tidak ditemukan.' });
    res.json({ data: item });
  })
);

const ALLOWED_CULTURE_CATS = [
  'Kesenian Tradisional',
  'Adat Istiadat',
  'Tradisi Masyarakat',
  'Kegiatan Kebudayaan',
];

router.post(
  '/culture',
  requireAdmin,
  wrap(async (req, res) => {
    const b = req.body || {};
    if (!b.name?.trim() || !b.description?.trim()) {
      return res.status(400).json({ message: 'Nama budaya dan deskripsi wajib diisi.' });
    }
    const created = await repository.createCulture({
      name: b.name.trim(),
      category: ALLOWED_CULTURE_CATS.includes(b.category) ? b.category : 'Kesenian Tradisional',
      short_description: String(b.short_description || '').trim(),
      description: b.description.trim(),
      history: String(b.history || '').trim(),
      schedule: String(b.schedule || '').trim(),
      location: String(b.location || '').trim(),
      event_info: String(b.event_info || '').trim(),
      image_url: String(b.image_url || '/images/budaya-seni.jpg').trim(),
      gallery_images: Array.isArray(b.gallery_images) ? b.gallery_images : [],
      is_placeholder: Boolean(b.is_placeholder),
    });
    res.status(201).json({ data: created });
  })
);

router.put(
  '/culture/:id',
  requireAdmin,
  wrap(async (req, res) => {
    const b = req.body || {};
    if (!b.name?.trim() || !b.description?.trim()) {
      return res.status(400).json({ message: 'Nama budaya dan deskripsi wajib diisi.' });
    }
    const updated = await repository.updateCulture(req.params.id, {
      name: b.name.trim(),
      category: ALLOWED_CULTURE_CATS.includes(b.category) ? b.category : 'Kesenian Tradisional',
      short_description: String(b.short_description || '').trim(),
      description: b.description.trim(),
      history: String(b.history || '').trim(),
      schedule: String(b.schedule || '').trim(),
      location: String(b.location || '').trim(),
      event_info: String(b.event_info || '').trim(),
      image_url: String(b.image_url || '/images/budaya-seni.jpg').trim(),
      gallery_images: Array.isArray(b.gallery_images) ? b.gallery_images : [],
      is_placeholder: Boolean(b.is_placeholder),
    });
    if (!updated) return res.status(404).json({ message: 'Data budaya tidak ditemukan.' });
    res.json({ data: updated });
  })
);

router.delete(
  '/culture/:id',
  requireAdmin,
  wrap(async (req, res) => {
    const ok = await repository.deleteCulture(req.params.id);
    if (!ok) return res.status(404).json({ message: 'Data budaya tidak ditemukan.' });
    res.json({ message: 'Data budaya berhasil dihapus.' });
  })
);

// =============================================================================
// Galeri
// =============================================================================
router.get(
  '/gallery',
  wrap(async (req, res) => {
    const data = await repository.listGallery({
      category: String(req.query.category || ''),
      search: String(req.query.search || ''),
    });
    res.json({ data });
  })
);

const ALLOWED_GALLERY_CATS = ['UMKM', 'Wisata', 'Budaya', 'Kegiatan Masyarakat'];

router.post(
  '/gallery',
  requireAdmin,
  wrap(async (req, res) => {
    const b = req.body || {};
    if (!b.title?.trim() || !b.image_url?.trim()) {
      return res.status(400).json({ message: 'Judul foto dan gambar wajib diisi.' });
    }
    const created = await repository.createGallery({
      title: b.title.trim(),
      category: ALLOWED_GALLERY_CATS.includes(b.category) ? b.category : 'Wisata',
      description: String(b.description || '').trim(),
      image_url: b.image_url.trim(),
    });
    res.status(201).json({ data: created });
  })
);

router.put(
  '/gallery/:id',
  requireAdmin,
  wrap(async (req, res) => {
    const b = req.body || {};
    if (!b.title?.trim() || !b.image_url?.trim()) {
      return res.status(400).json({ message: 'Judul foto dan gambar wajib diisi.' });
    }
    const updated = await repository.updateGallery(req.params.id, {
      title: b.title.trim(),
      category: ALLOWED_GALLERY_CATS.includes(b.category) ? b.category : 'Wisata',
      description: String(b.description || '').trim(),
      image_url: b.image_url.trim(),
    });
    if (!updated) return res.status(404).json({ message: 'Foto galeri tidak ditemukan.' });
    res.json({ data: updated });
  })
);

router.delete(
  '/gallery/:id',
  requireAdmin,
  wrap(async (req, res) => {
    const ok = await repository.deleteGallery(req.params.id);
    if (!ok) return res.status(404).json({ message: 'Foto galeri tidak ditemukan.' });
    res.json({ message: 'Foto galeri berhasil dihapus.' });
  })
);

// =============================================================================
// Pesan Pengunjung
// =============================================================================
router.post(
  '/messages',
  wrap(async (req, res) => {
    const { name, email, phone, subject, message } = req.body || {};
    if (!name?.trim() || name.trim().length < 2) {
      return res.status(400).json({ message: 'Nama lengkap wajib diisi (minimal 2 karakter).' });
    }
    if (!email?.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return res.status(400).json({ message: 'Alamat email tidak valid.' });
    }
    if (!subject?.trim()) {
      return res.status(400).json({ message: 'Subjek wajib diisi.' });
    }
    if (!message?.trim() || message.trim().length < 10) {
      return res.status(400).json({ message: 'Pesan wajib diisi (minimal 10 karakter).' });
    }

    const created = await repository.createMessage({
      name: name.trim(),
      email: email.trim(),
      phone: String(phone || '').trim(),
      subject: subject.trim(),
      message: message.trim(),
    });
    res.status(201).json({ data: created, message: 'Pesan Anda berhasil dikirim.' });
  })
);

router.get(
  '/messages',
  requireAdmin,
  wrap(async (_req, res) => {
    const data = await repository.listMessages();
    res.json({ data });
  })
);

router.patch(
  '/messages/:id/read',
  requireAdmin,
  wrap(async (req, res) => {
    const updated = await repository.markMessageRead(req.params.id);
    if (!updated) return res.status(404).json({ message: 'Pesan tidak ditemukan.' });
    res.json({ data: updated });
  })
);

router.delete(
  '/messages/:id',
  requireAdmin,
  wrap(async (req, res) => {
    const ok = await repository.deleteMessage(req.params.id);
    if (!ok) return res.status(404).json({ message: 'Pesan tidak ditemukan.' });
    res.json({ message: 'Pesan berhasil dihapus.' });
  })
);

export default router;
