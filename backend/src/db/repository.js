import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { supabase } from '../config/supabase.js';
import { isSupabaseConfigured } from '../config/env.js';
import { buildInitialSeedData } from './seedData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.resolve(__dirname, '../../data');
const STORE_PATH = path.join(DATA_DIR, 'store.json');

function ensureLocalStore() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(STORE_PATH)) {
    const seed = buildInitialSeedData();
    fs.writeFileSync(STORE_PATH, JSON.stringify(seed, null, 2), 'utf8');
  }
}

function readLocalStore() {
  ensureLocalStore();
  return JSON.parse(fs.readFileSync(STORE_PATH, 'utf8'));
}

function writeLocalStore(data) {
  ensureLocalStore();
  fs.writeFileSync(STORE_PATH, JSON.stringify(data, null, 2), 'utf8');
}

function matchSearch(value, search) {
  if (!search) return true;
  return String(value || '').toLowerCase().includes(search.toLowerCase());
}

export function getStorageModeLabel() {
  return isSupabaseConfigured ? 'Supabase PostgreSQL & Storage' : 'Lokal Persisten (JSON & Disk)';
}

export const repository = {
  // === AUTH / ADMIN ===
  async findAdminByEmail(email) {
    const normalized = String(email || '').trim().toLowerCase();
    if (isSupabaseConfigured) {
      const { data, error } = await supabase
        .from('admins')
        .select('*')
        .eq('email', normalized)
        .maybeSingle();
      if (error) throw error;
      return data;
    }
    const store = readLocalStore();
    return store.admins.find((a) => a.email.toLowerCase() === normalized) || null;
  },

  async findAdminById(id) {
    if (isSupabaseConfigured) {
      const { data, error } = await supabase
        .from('admins')
        .select('id, email, name, created_at')
        .eq('id', id)
        .maybeSingle();
      if (error) throw error;
      return data;
    }
    const store = readLocalStore();
    const admin = store.admins.find((a) => a.id === id);
    if (!admin) return null;
    const { password_hash, ...safe } = admin;
    return safe;
  },

  // === VILLAGE PROFILE ===
  async getProfile() {
    if (isSupabaseConfigured) {
      const { data, error } = await supabase
        .from('village_profile')
        .select('*')
        .eq('id', 'main')
        .maybeSingle();
      if (error) throw error;
      return data;
    }
    return readLocalStore().village_profile;
  },

  async updateProfile(payload) {
    const now = new Date().toISOString();
    if (isSupabaseConfigured) {
      const { data, error } = await supabase
        .from('village_profile')
        .upsert({ id: 'main', ...payload, updated_at: now })
        .select('*')
        .single();
      if (error) throw error;
      return data;
    }
    const store = readLocalStore();
    store.village_profile = { ...store.village_profile, ...payload, id: 'main', updated_at: now };
    writeLocalStore(store);
    return store.village_profile;
  },

  // === CONTACT INFO ===
  async getContact() {
    if (isSupabaseConfigured) {
      const { data, error } = await supabase
        .from('contact_info')
        .select('*')
        .eq('id', 'main')
        .maybeSingle();
      if (error) throw error;
      return data;
    }
    return readLocalStore().contact_info;
  },

  async updateContact(payload) {
    const now = new Date().toISOString();
    if (isSupabaseConfigured) {
      const { data, error } = await supabase
        .from('contact_info')
        .upsert({ id: 'main', ...payload, updated_at: now })
        .select('*')
        .single();
      if (error) throw error;
      return data;
    }
    const store = readLocalStore();
    store.contact_info = { ...store.contact_info, ...payload, id: 'main', updated_at: now };
    writeLocalStore(store);
    return store.contact_info;
  },

  // === UMKM ===
  async listUmkm({ search = '', category = '', featured = false } = {}) {
    if (isSupabaseConfigured) {
      let query = supabase.from('umkm').select('*').order('created_at', { ascending: false });
      if (category && category !== 'Semua') query = query.eq('category', category);
      if (featured) query = query.eq('is_featured', true);
      if (search) query = query.ilike('name', `%${search}%`);
      const { data, error } = await query;
      if (error) throw error;
      return data;
    }
    const store = readLocalStore();
    return store.umkm
      .filter((item) => {
        if (category && category !== 'Semua' && item.category !== category) return false;
        if (featured && !item.is_featured) return false;
        if (search && !matchSearch(item.name, search) && !matchSearch(item.description, search))
          return false;
        return true;
      })
      .sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
  },

  async getUmkmById(id) {
    if (isSupabaseConfigured) {
      const { data: umkm, error } = await supabase.from('umkm').select('*').eq('id', id).maybeSingle();
      if (error) throw error;
      if (!umkm) return null;
      const { data: products, error: prodErr } = await supabase
        .from('umkm_products')
        .select('*')
        .eq('umkm_id', id)
        .order('created_at', { ascending: false });
      if (prodErr) throw prodErr;
      return { ...umkm, products: products || [] };
    }
    const store = readLocalStore();
    const umkm = store.umkm.find((u) => u.id === id);
    if (!umkm) return null;
    const products = store.umkm_products.filter((p) => p.umkm_id === id);
    return { ...umkm, products };
  },

  async createUmkm(payload) {
    const now = new Date().toISOString();
    if (isSupabaseConfigured) {
      const { data, error } = await supabase
        .from('umkm')
        .insert({ ...payload, created_at: now, updated_at: now })
        .select('*')
        .single();
      if (error) throw error;
      return data;
    }
    const store = readLocalStore();
    const record = { id: crypto.randomUUID(), ...payload, created_at: now, updated_at: now };
    store.umkm.unshift(record);
    writeLocalStore(store);
    return record;
  },

  async updateUmkm(id, payload) {
    const now = new Date().toISOString();
    if (isSupabaseConfigured) {
      const { data, error } = await supabase
        .from('umkm')
        .update({ ...payload, updated_at: now })
        .eq('id', id)
        .select('*')
        .maybeSingle();
      if (error) throw error;
      return data;
    }
    const store = readLocalStore();
    const idx = store.umkm.findIndex((u) => u.id === id);
    if (idx === -1) return null;
    store.umkm[idx] = { ...store.umkm[idx], ...payload, id, updated_at: now };
    writeLocalStore(store);
    return store.umkm[idx];
  },

  async deleteUmkm(id) {
    if (isSupabaseConfigured) {
      const { error } = await supabase.from('umkm').delete().eq('id', id);
      if (error) throw error;
      return true;
    }
    const store = readLocalStore();
    const prev = store.umkm.length;
    store.umkm = store.umkm.filter((u) => u.id !== id);
    store.umkm_products = store.umkm_products.filter((p) => p.umkm_id !== id);
    writeLocalStore(store);
    return store.umkm.length < prev;
  },

  // === UMKM PRODUCTS ===
  async listProducts({ umkmId = '', search = '' } = {}) {
    if (isSupabaseConfigured) {
      let query = supabase
        .from('umkm_products')
        .select('*, umkm:umkm_id(name, category)')
        .order('created_at', { ascending: false });
      if (umkmId) query = query.eq('umkm_id', umkmId);
      if (search) query = query.ilike('name', `%${search}%`);
      const { data, error } = await query;
      if (error) throw error;
      return (data || []).map((row) => ({
        ...row,
        umkm_name: row.umkm?.name || '',
      }));
    }
    const store = readLocalStore();
    const umkmMap = Object.fromEntries(store.umkm.map((u) => [u.id, u.name]));
    return store.umkm_products
      .filter((p) => {
        if (umkmId && p.umkm_id !== umkmId) return false;
        if (search && !matchSearch(p.name, search) && !matchSearch(p.description, search))
          return false;
        return true;
      })
      .map((p) => ({ ...p, umkm_name: umkmMap[p.umkm_id] || '' }))
      .sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
  },

  async getProductById(id) {
    if (isSupabaseConfigured) {
      const { data, error } = await supabase
        .from('umkm_products')
        .select('*, umkm:umkm_id(*)')
        .eq('id', id)
        .maybeSingle();
      if (error) throw error;
      return data;
    }
    const store = readLocalStore();
    const product = store.umkm_products.find((p) => p.id === id);
    if (!product) return null;
    const umkm = store.umkm.find((u) => u.id === product.umkm_id) || null;
    return { ...product, umkm };
  },

  async createProduct(payload) {
    const now = new Date().toISOString();
    if (isSupabaseConfigured) {
      const { data, error } = await supabase
        .from('umkm_products')
        .insert({ ...payload, created_at: now, updated_at: now })
        .select('*')
        .single();
      if (error) throw error;
      return data;
    }
    const store = readLocalStore();
    const record = { id: crypto.randomUUID(), ...payload, created_at: now, updated_at: now };
    store.umkm_products.unshift(record);
    writeLocalStore(store);
    return record;
  },

  async updateProduct(id, payload) {
    const now = new Date().toISOString();
    if (isSupabaseConfigured) {
      const { data, error } = await supabase
        .from('umkm_products')
        .update({ ...payload, updated_at: now })
        .eq('id', id)
        .select('*')
        .maybeSingle();
      if (error) throw error;
      return data;
    }
    const store = readLocalStore();
    const idx = store.umkm_products.findIndex((p) => p.id === id);
    if (idx === -1) return null;
    store.umkm_products[idx] = { ...store.umkm_products[idx], ...payload, id, updated_at: now };
    writeLocalStore(store);
    return store.umkm_products[idx];
  },

  async deleteProduct(id) {
    if (isSupabaseConfigured) {
      const { error } = await supabase.from('umkm_products').delete().eq('id', id);
      if (error) throw error;
      return true;
    }
    const store = readLocalStore();
    const prev = store.umkm_products.length;
    store.umkm_products = store.umkm_products.filter((p) => p.id !== id);
    writeLocalStore(store);
    return store.umkm_products.length < prev;
  },

  // === TOURISM ===
  async listTourism({ search = '', category = '', featured = false } = {}) {
    if (isSupabaseConfigured) {
      let query = supabase
        .from('tourism_destinations')
        .select('*')
        .order('created_at', { ascending: false });
      if (category && category !== 'Semua') query = query.eq('category', category);
      if (featured) query = query.eq('is_featured', true);
      if (search) query = query.or(`name.ilike.%${search}%,location.ilike.%${search}%`);
      const { data, error } = await query;
      if (error) throw error;
      return data;
    }
    const store = readLocalStore();
    return store.tourism_destinations
      .filter((item) => {
        if (category && category !== 'Semua' && item.category !== category) return false;
        if (featured && !item.is_featured) return false;
        if (
          search &&
          !matchSearch(item.name, search) &&
          !matchSearch(item.location, search) &&
          !matchSearch(item.description, search)
        ) {
          return false;
        }
        return true;
      })
      .sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
  },

  async getTourismById(id) {
    if (isSupabaseConfigured) {
      const { data, error } = await supabase
        .from('tourism_destinations')
        .select('*')
        .eq('id', id)
        .maybeSingle();
      if (error) throw error;
      return data;
    }
    return readLocalStore().tourism_destinations.find((t) => t.id === id) || null;
  },

  async createTourism(payload) {
    const now = new Date().toISOString();
    if (isSupabaseConfigured) {
      const { data, error } = await supabase
        .from('tourism_destinations')
        .insert({ ...payload, created_at: now, updated_at: now })
        .select('*')
        .single();
      if (error) throw error;
      return data;
    }
    const store = readLocalStore();
    const record = { id: crypto.randomUUID(), ...payload, created_at: now, updated_at: now };
    store.tourism_destinations.unshift(record);
    writeLocalStore(store);
    return record;
  },

  async updateTourism(id, payload) {
    const now = new Date().toISOString();
    if (isSupabaseConfigured) {
      const { data, error } = await supabase
        .from('tourism_destinations')
        .update({ ...payload, updated_at: now })
        .eq('id', id)
        .select('*')
        .maybeSingle();
      if (error) throw error;
      return data;
    }
    const store = readLocalStore();
    const idx = store.tourism_destinations.findIndex((t) => t.id === id);
    if (idx === -1) return null;
    store.tourism_destinations[idx] = {
      ...store.tourism_destinations[idx],
      ...payload,
      id,
      updated_at: now,
    };
    writeLocalStore(store);
    return store.tourism_destinations[idx];
  },

  async deleteTourism(id) {
    if (isSupabaseConfigured) {
      const { error } = await supabase.from('tourism_destinations').delete().eq('id', id);
      if (error) throw error;
      return true;
    }
    const store = readLocalStore();
    const prev = store.tourism_destinations.length;
    store.tourism_destinations = store.tourism_destinations.filter((t) => t.id !== id);
    writeLocalStore(store);
    return store.tourism_destinations.length < prev;
  },

  // === CULTURE ===
  async listCulture({ search = '', category = '' } = {}) {
    if (isSupabaseConfigured) {
      let query = supabase
        .from('culture_items')
        .select('*')
        .order('created_at', { ascending: false });
      if (category && category !== 'Semua') query = query.eq('category', category);
      if (search) query = query.ilike('name', `%${search}%`);
      const { data, error } = await query;
      if (error) throw error;
      return data;
    }
    const store = readLocalStore();
    return store.culture_items
      .filter((item) => {
        if (category && category !== 'Semua' && item.category !== category) return false;
        if (search && !matchSearch(item.name, search) && !matchSearch(item.description, search))
          return false;
        return true;
      })
      .sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
  },

  async getCultureById(id) {
    if (isSupabaseConfigured) {
      const { data, error } = await supabase
        .from('culture_items')
        .select('*')
        .eq('id', id)
        .maybeSingle();
      if (error) throw error;
      return data;
    }
    return readLocalStore().culture_items.find((c) => c.id === id) || null;
  },

  async createCulture(payload) {
    const now = new Date().toISOString();
    if (isSupabaseConfigured) {
      const { data, error } = await supabase
        .from('culture_items')
        .insert({ ...payload, created_at: now, updated_at: now })
        .select('*')
        .single();
      if (error) throw error;
      return data;
    }
    const store = readLocalStore();
    const record = { id: crypto.randomUUID(), ...payload, created_at: now, updated_at: now };
    store.culture_items.unshift(record);
    writeLocalStore(store);
    return record;
  },

  async updateCulture(id, payload) {
    const now = new Date().toISOString();
    if (isSupabaseConfigured) {
      const { data, error } = await supabase
        .from('culture_items')
        .update({ ...payload, updated_at: now })
        .eq('id', id)
        .select('*')
        .maybeSingle();
      if (error) throw error;
      return data;
    }
    const store = readLocalStore();
    const idx = store.culture_items.findIndex((c) => c.id === id);
    if (idx === -1) return null;
    store.culture_items[idx] = { ...store.culture_items[idx], ...payload, id, updated_at: now };
    writeLocalStore(store);
    return store.culture_items[idx];
  },

  async deleteCulture(id) {
    if (isSupabaseConfigured) {
      const { error } = await supabase.from('culture_items').delete().eq('id', id);
      if (error) throw error;
      return true;
    }
    const store = readLocalStore();
    const prev = store.culture_items.length;
    store.culture_items = store.culture_items.filter((c) => c.id !== id);
    writeLocalStore(store);
    return store.culture_items.length < prev;
  },

  // === GALLERY ===
  async listGallery({ category = '', search = '' } = {}) {
    if (isSupabaseConfigured) {
      let query = supabase
        .from('gallery_items')
        .select('*')
        .order('created_at', { ascending: false });
      if (category && category !== 'Semua') query = query.eq('category', category);
      if (search) query = query.ilike('title', `%${search}%`);
      const { data, error } = await query;
      if (error) throw error;
      return data;
    }
    const store = readLocalStore();
    return store.gallery_items
      .filter((item) => {
        if (category && category !== 'Semua' && item.category !== category) return false;
        if (search && !matchSearch(item.title, search) && !matchSearch(item.description, search))
          return false;
        return true;
      })
      .sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
  },

  async createGallery(payload) {
    const now = new Date().toISOString();
    if (isSupabaseConfigured) {
      const { data, error } = await supabase
        .from('gallery_items')
        .insert({ ...payload, created_at: now, updated_at: now })
        .select('*')
        .single();
      if (error) throw error;
      return data;
    }
    const store = readLocalStore();
    const record = { id: crypto.randomUUID(), ...payload, created_at: now, updated_at: now };
    store.gallery_items.unshift(record);
    writeLocalStore(store);
    return record;
  },

  async updateGallery(id, payload) {
    const now = new Date().toISOString();
    if (isSupabaseConfigured) {
      const { data, error } = await supabase
        .from('gallery_items')
        .update({ ...payload, updated_at: now })
        .eq('id', id)
        .select('*')
        .maybeSingle();
      if (error) throw error;
      return data;
    }
    const store = readLocalStore();
    const idx = store.gallery_items.findIndex((g) => g.id === id);
    if (idx === -1) return null;
    store.gallery_items[idx] = { ...store.gallery_items[idx], ...payload, id, updated_at: now };
    writeLocalStore(store);
    return store.gallery_items[idx];
  },

  async deleteGallery(id) {
    if (isSupabaseConfigured) {
      const { error } = await supabase.from('gallery_items').delete().eq('id', id);
      if (error) throw error;
      return true;
    }
    const store = readLocalStore();
    const prev = store.gallery_items.length;
    store.gallery_items = store.gallery_items.filter((g) => g.id !== id);
    writeLocalStore(store);
    return store.gallery_items.length < prev;
  },

  // === CONTACT MESSAGES ===
  async listMessages() {
    if (isSupabaseConfigured) {
      const { data, error } = await supabase
        .from('contact_messages')
        .select('*')
        .order('created_at', { ascending: false });
      if (error) throw error;
      return data;
    }
    return readLocalStore().contact_messages.sort(
      (a, b) => new Date(b.created_at) - new Date(a.created_at)
    );
  },

  async createMessage(payload) {
    const now = new Date().toISOString();
    if (isSupabaseConfigured) {
      const { data, error } = await supabase
        .from('contact_messages')
        .insert({ ...payload, is_read: false, created_at: now })
        .select('*')
        .single();
      if (error) throw error;
      return data;
    }
    const store = readLocalStore();
    const record = { id: crypto.randomUUID(), ...payload, is_read: false, created_at: now };
    store.contact_messages.unshift(record);
    writeLocalStore(store);
    return record;
  },

  async markMessageRead(id) {
    if (isSupabaseConfigured) {
      const { data, error } = await supabase
        .from('contact_messages')
        .update({ is_read: true })
        .eq('id', id)
        .select('*')
        .maybeSingle();
      if (error) throw error;
      return data;
    }
    const store = readLocalStore();
    const idx = store.contact_messages.findIndex((m) => m.id === id);
    if (idx === -1) return null;
    store.contact_messages[idx].is_read = true;
    writeLocalStore(store);
    return store.contact_messages[idx];
  },

  async deleteMessage(id) {
    if (isSupabaseConfigured) {
      const { error } = await supabase.from('contact_messages').delete().eq('id', id);
      if (error) throw error;
      return true;
    }
    const store = readLocalStore();
    const prev = store.contact_messages.length;
    store.contact_messages = store.contact_messages.filter((m) => m.id !== id);
    writeLocalStore(store);
    return store.contact_messages.length < prev;
  },
};
