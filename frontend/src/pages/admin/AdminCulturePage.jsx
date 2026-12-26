import { useEffect, useState, useCallback } from 'react';
import { Landmark, Loader2, Pencil, Plus, Search, Trash2 } from 'lucide-react';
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
  category: 'Kesenian Tradisional',
  short_description: '',
  description: '',
  history: '',
  schedule: '',
  location: 'Padukuhan Tritis, Ngargosari',
  event_info: '',
  image_url: '/images/budaya-seni.jpg',
  is_placeholder: false,
};

export function AdminCulturePage() {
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
      const res = await api.getCultureList({ search: search.trim() });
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
      category: item.category || 'Kesenian Tradisional',
      short_description: item.short_description || '',
      description: item.description || '',
      history: item.history || '',
      schedule: item.schedule || '',
      location: item.location || '',
      event_info: item.event_info || '',
      image_url: item.image_url || '',
      is_placeholder: Boolean(item.is_placeholder),
    });
    setFormErrors({});
    setModalOpen(true);
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Nama kesenian atau tradisi wajib diisi.';
    if (!form.description.trim()) errs.description = 'Deskripsi wajib diisi.';
    setFormErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSaving(true);
    try {
      if (editing) {
        await api.updateCulture(editing.id, form);
        showToast('Data budaya berhasil diperbarui.');
      } else {
        await api.createCulture(form);
        showToast('Data budaya berhasil ditambahkan.');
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
      await api.deleteCulture(deleteTarget.id);
      showToast('Data budaya berhasil dihapus.');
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
          <h2 className="font-serif text-2xl font-semibold text-forest-950">
            Kelola Budaya & Tradisi
          </h2>
          <p className="text-sm text-earth-600">
            Kelola kesenian tradisional, adat istiadat, tradisi masyarakat, dan agenda kebudayaan.
          </p>
        </div>
        <button type="button" onClick={openCreate} className="btn-primary self-start sm:self-auto">
          <Plus className="h-4 w-4" />
          Tambah Budaya
        </button>
      </div>

      <div className="relative max-w-md">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-earth-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Cari kesenian atau tradisi..."
          className="input-field pl-10"
        />
      </div>

      {loading ? (
        <LoadingSpinner label="Memuat data budaya..." />
      ) : error ? (
        <ErrorState message={error} onRetry={loadData} />
      ) : items.length === 0 ? (
        <EmptyState
          icon={Landmark}
          title="Belum ada data budaya"
          description="Tambahkan dokumentasi kesenian atau tradisi masyarakat."
        />
      ) : (
        <div className="overflow-hidden rounded-2xl border border-earth-200/80 bg-white shadow-card">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="border-b border-earth-100 bg-cream-100/80 text-xs font-semibold uppercase tracking-wide text-earth-700">
                <tr>
                  <th className="px-4 py-3.5">Kesenian / Tradisi</th>
                  <th className="px-4 py-3.5">Kategori</th>
                  <th className="px-4 py-3.5">Jadwal</th>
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
                          {item.is_placeholder && (
                            <span className="badge-placeholder mt-1">Placeholder</span>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="badge-earth">{item.category}</span>
                    </td>
                    <td className="px-4 py-3 text-earth-700">{item.schedule || '-'}</td>
                    <td className="px-4 py-3 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => openEdit(item)}
                          className="rounded-lg border border-earth-200 p-2 text-forest-800 hover:bg-forest-50"
                          title="Edit"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(item)}
                          className="rounded-lg border border-red-200 p-2 text-red-600 hover:bg-red-50"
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
        title={editing ? 'Edit Data Budaya' : 'Tambah Data Budaya'}
        onClose={() => !saving && setModalOpen(false)}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label-field">
                Nama Kesenian / Tradisi <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="input-field"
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
                <option value="Kesenian Tradisional">Kesenian Tradisional</option>
                <option value="Adat Istiadat">Adat Istiadat</option>
                <option value="Tradisi Masyarakat">Tradisi Masyarakat</option>
                <option value="Kegiatan Kebudayaan">Kegiatan Kebudayaan</option>
              </select>
            </div>
          </div>

          <div>
            <label className="label-field">Deskripsi Singkat</label>
            <input
              type="text"
              value={form.short_description}
              onChange={(e) => setForm({ ...form, short_description: e.target.value })}
              className="input-field"
            />
          </div>

          <div>
            <label className="label-field">
              Deskripsi Lengkap <span className="text-red-600">*</span>
            </label>
            <textarea
              rows={3}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="input-field"
            />
            {formErrors.description && (
              <p className="mt-1 text-xs text-red-600">{formErrors.description}</p>
            )}
          </div>

          <div>
            <label className="label-field">Sejarah Singkat (verifikasi dengan tokoh setempat)</label>
            <textarea
              rows={3}
              value={form.history}
              onChange={(e) => setForm({ ...form, history: e.target.value })}
              className="input-field"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label-field">Jadwal / Waktu Pelaksanaan</label>
              <input
                type="text"
                value={form.schedule}
                onChange={(e) => setForm({ ...form, schedule: e.target.value })}
                className="input-field"
              />
            </div>
            <div>
              <label className="label-field">Lokasi Kegiatan</label>
              <input
                type="text"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                className="input-field"
              />
            </div>
          </div>

          <div>
            <label className="label-field">Informasi Acara Tambahan</label>
            <textarea
              rows={2}
              value={form.event_info}
              onChange={(e) => setForm({ ...form, event_info: e.target.value })}
              className="input-field"
            />
          </div>

          <ImageUploadField
            label="Foto Dokumentasi Utama"
            value={form.image_url}
            onChange={(url) => setForm({ ...form, image_url: url })}
            folder="culture"
          />

          <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-earth-800">
            <input
              type="checkbox"
              checked={form.is_placeholder}
              onChange={(e) => setForm({ ...form, is_placeholder: e.target.checked })}
              className="h-4 w-4 rounded border-earth-300 text-amber-600"
            />
            Tandai sebagai data contoh (perlu verifikasi)
          </label>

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
              {editing ? 'Simpan Perubahan' : 'Tambah Budaya'}
            </button>
          </div>
        </form>
      </AdminModal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Hapus Data Budaya?"
        message={`Data "${deleteTarget?.name}" akan dihapus permanen.`}
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
