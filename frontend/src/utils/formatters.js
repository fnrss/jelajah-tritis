export function formatRupiah(amount) {
  if (amount === null || amount === undefined || amount === '') {
    return 'Harga sesuai kesepakatan';
  }
  const numeric = Number(amount);
  if (Number.isNaN(numeric) || numeric <= 0) {
    return 'Harga sesuai kesepakatan';
  }
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(numeric);
}

export function normalizePhoneForWhatsApp(phone) {
  if (!phone) return '';
  const digits = String(phone).replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('0')) {
    return `62${digits.slice(1)}`;
  }
  if (digits.startsWith('62')) {
    return digits;
  }
  return `62${digits}`;
}

export function buildWhatsAppLink(phone, message = '') {
  const normalized = normalizePhoneForWhatsApp(phone);
  if (!normalized) return '#';
  const text = encodeURIComponent(message);
  return `https://wa.me/${normalized}${text ? `?text=${text}` : ''}`;
}

export function formatDateId(dateString) {
  if (!dateString) return '-';
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return dateString;
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

export const UMKM_CATEGORIES = ['Semua', 'Kuliner', 'Kerajinan', 'Pertanian', 'Lainnya'];
export const TOURISM_CATEGORIES = ['Semua', 'Wisata Alam', 'Panorama Bukit', 'Edukasi', 'Lainnya'];
export const CULTURE_CATEGORIES = [
  'Semua',
  'Kesenian Tradisional',
  'Adat Istiadat',
  'Tradisi Masyarakat',
  'Kegiatan Kebudayaan',
];
export const GALLERY_CATEGORIES = ['Semua', 'UMKM', 'Wisata', 'Budaya', 'Kegiatan Masyarakat'];
