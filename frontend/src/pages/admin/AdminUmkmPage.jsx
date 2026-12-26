import { useEffect, useState, useCallback } from 'react';
import { Loader2, Pencil, Plus, Search, Store, Trash2 } from 'lucide-react';
import { api, resolveImageUrl } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { AdminModal } from '../../components/admin/AdminModal';
import { ImageUploadField } from '../../components/admin/ImageUploadField';
import {
  ConfirmDialog,
  EmptyState,
  ErrorState,
  LoadingSpinner,
} from '../../components/common/StateViews';

const EMPTY_FORM = {
  name: '',
  category: 'Kuliner',
  owner_name: '',
  address: 'Padukuhan Tritis, Ngargosari, Samigaluh, Kulon Progo',
  phone: '',
  whatsapp: '',
  short_description: '',
  description: '',
  image_url: '/images/umkm-kuliner.jpg',
  is_featured: false,
  is_placeholder: false,
};

export function AdminUmkmPage() {
  const { showToast } = useToast();
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [formErrors, setFormErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.getUmkmList({ search: search.trim() });
      setItems(res.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [search]);

  useEffect(() => {
    const t = setTimeout(loadData, 200);
    return () => clearTimeout(t);
  }, [loadData]);

  const openCreate = () => {
    setEditing(null);
    setForm(EMPTY_FORM);
    setFormErrors({});
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setEditing(item);
    setForm({
      name: item.name || '',
      category: item.category || 'Kuliner',
      owner_name: item.owner_name || '',
      address: item.address || '',
      phone: item.phone || '',
      whatsapp: item.whatsapp || '',
      short_description: item.short_description || '',
      description: item.description || '',
      image_url: item.image_url || '',
      is_featured: Boolean(item.is_featured),
      is_placeholder: Boolean(item.is_placeholder),
    });
    setFormErrors({});
    setModalOpen(true);
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Nama UMKM wajib diisi.';
    if (!form.owner_name.trim()) errs.owner_name = 'Nama pemilik wajib diisi.';
    if (!form.description.trim()) errs.description = 'Deskripsi usaha wajib diisi.';
    setFormErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSaving(true);
    try {
      if (editing) {
        await api.updateUmkm(editing.id, form);
        showToast('Data UMKM berhasil diperbarui.');
      } else {
        await api.createUmkm(form);
        showToast('Data UMKM baru berhasil ditambahkan.');
      }
      setModalOpen(false);
      loadData();
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await api.deleteUmkm(deleteTarget.id);
      showToast('Data UMKM berhasil dihapus.');
      setDeleteTarget(null);
      loadData();
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-serif text-2xl font-semibold text-forest-950">Kelola Data UMKM</h2>
          <p className="text-sm text-earth-600">Tambah, ubah, atau hapus profil usaha masyarakat.</p>
        </div>
        <button type="button" onClick={openCreate} className="btn-primary self-start sm:self-auto">
          <Plus className="h-4 w-4" />
          Tambah UMKM
        </button>
      </div>

      <div className="relative max-w-md">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-earth-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Cari nama UMKM..."
          className="input-field pl-10"
        />
      </div>

      {loading ? (
        <LoadingSpinner label="Memuat data UMKM..." />
      ) : error ? (
        <ErrorState message={error} onRetry={loadData} />
      ) : items.length === 0 ? (
        <EmptyState
          icon={Store}
          title="Belum ada data UMKM"
          description="Klik tombol Tambah UMKM untuk memasukkan data pertama."
        />
      ) : (
        <div className="overflow-hidden rounded-2xl border border-earth-200/80 bg-white shadow-card">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left text-sm">
              <thead className="border-b border-earth-100 bg-cream-100/80 text-xs font-semibold uppercase tracking-wide text-earth-700">
                <tr>
                  <th className="px-4 py-3.5">UMKM</th>
                  <th className="px-4 py-3.5">Kategori</th>
                  <th className="px-4 py-3.5">Pemilik</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-4 py-3.5 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-earth-100">
                {items.map((item) => (
                  <tr key={item.id} className="transition hover:bg-cream-50/70">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <img
                          src={resolveImageUrl(item.image_url)}
                          alt={item.name}
                          className="h-12 w-16 rounded-lg object-cover"
                        />
                        <div>
                          <p className="font-semibold text-forest-950">{item.name}</p>
                          <p className="line-clamp-1 max-w-xs text-xs text-earth-500">
                            {item.short_description || item.description}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="badge-soft">{item.category}</span>
                    </td>
                    <td className="px-4 py-3 text-earth-700">{item.owner_name}</td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-1">
                        {item.is_featured && <span className="badge-earth">Unggulan</span>}
                        {item.is_placeholder && (
                          <span className="badge-placeholder">Placeholder</span>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => openEdit(item)}
                          className="rounded-lg border border-earth-200 p-2 text-forest-800 transition hover:bg-forest-50"
                          title="Edit"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(item)}
                          className="rounded-lg border border-red-200 p-2 text-red-600 transition hover:bg-red-50"
                          title="Hapus"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <AdminModal
        open={modalOpen}
        title={editing ? 'Edit Data UMKM' : 'Tambah Data UMKM Baru'}
        subtitle="Lengkapi informasi usaha agar tampil rapi di halaman katalog."
        onClose={() => !saving && setModalOpen(false)}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label-field">
                Nama UMKM <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="input-field"
                placeholder="Nama usaha"
              />
              {formErrors.name && <p className="mt-1 text-xs text-red-600">{formErrors.name}</p>}
            </div>

            <div>
              <label className="label-field">Kategori</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="input-field"
              >
                <option value="Kuliner">Kuliner</option>
                <option value="Kerajinan">Kerajinan</option>
                <option value="Pertanian">Pertanian</option>
                <option value="Lainnya">Lainnya</option>
              </select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label-field">
                Nama Pemilik / Pengelola <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                value={form.owner_name}
                onChange={(e) => setForm({ ...form, owner_name: e.target.value })}
                className="input-field"
                placeholder="Nama pemilik"
              />
              {formErrors.owner_name && (
                <p className="mt-1 text-xs text-red-600">{formErrors.owner_name}</p>
              )}
            </div>
            <div>
              <label className="label-field">Nomor Telepon</label>
              <input
                type="text"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="input-field"
                placeholder="0812-xxxx-xxxx"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label-field">Nomor WhatsApp</label>
              <input
                type="text"
                value={form.whatsapp}
                onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                className="input-field"
                placeholder="62812xxxxxxxx"
              />
            </div>
            <div>
              <label className="label-field">Alamat Usaha</label>
              <input
                type="text"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                className="input-field"
              />
            </div>
          </div>

          <div>
            <label className="label-field">Deskripsi Singkat</label>
            <input
              type="text"
              value={form.short_description}
              onChange={(e) => setForm({ ...form, short_description: e.target.value })}
              className="input-field"
              placeholder="Ringkasan 1 kalimat untuk tampilan kartu"
            />
          </div>

          <div>
            <label className="label-field">
              Deskripsi Lengkap <span className="text-red-600">*</span>
            </label>
            <textarea
              rows={4}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="input-field"
              placeholder="Ceritakan usaha dan keunggulan produk..."
            />
            {formErrors.description && (
              <p className="mt-1 text-xs text-red-600">{formErrors.description}</p>
            )}
          </div>

          <ImageUploadField
            label="Foto Usaha / Produk Utama"
            value={form.image_url}
            onChange={(url) => setForm({ ...form, image_url: url })}
            folder="umkm"
          />

          <div className="flex flex-wrap gap-6 pt-1">
            <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-earth-800">
              <input
                type="checkbox"
                checked={form.is_featured}
                onChange={(e) => setForm({ ...form, is_featured: e.target.checked })}
                className="h-4 w-4 rounded border-earth-300 text-forest-700 focus:ring-forest-600"
              />
              Tampilkan sebagai rekomendasi di Beranda
            </label>
            <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-earth-800">
              <input
                type="checkbox"
                checked={form.is_placeholder}
                onChange={(e) => setForm({ ...form, is_placeholder: e.target.checked })}
                className="h-4 w-4 rounded border-earth-300 text-amber-600 focus:ring-amber-500"
              />
              Tandai sebagai data contoh (perlu verifikasi)
            </label>
          </div>

          <div className="flex justify-end gap-3 border-t border-earth-100 pt-4">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              disabled={saving}
              className="btn-secondary"
            >
              Batal
            </button>
            <button type="submit" disabled={saving} className="btn-primary">
              {saving && <Loader2 className="h-4 w-4 animate-spin" />}
              {editing ? 'Simpan Perubahan' : 'Tambah UMKM'}
            </button>
          </div>
        </form>
      </AdminModal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Hapus Data UMKM?"
        message={`Data "${deleteTarget?.name}" beserta produk yang terkait akan dihapus secara permanen.`}
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
