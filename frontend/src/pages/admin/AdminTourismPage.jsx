import { useEffect, useState, useCallback } from 'react';
import { Loader2, Mountain, Pencil, Plus, Search, Trash2 } from 'lucide-react';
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
  category: 'Wisata Alam',
  location: 'Padukuhan Tritis, Ngargosari, Samigaluh',
  short_description: '',
  description: '',
  attractions: '',
  facilities: '',
  opening_hours: '',
  ticket_info: '',
  maps_url: '',
  image_url: '/images/wisata-alam.jpg',
  is_featured: false,
  is_placeholder: false,
};

export function AdminTourismPage() {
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
      const res = await api.getTourismList({ search: search.trim() });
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
      category: item.category || 'Wisata Alam',
      location: item.location || '',
      short_description: item.short_description || '',
      description: item.description || '',
      attractions: item.attractions || '',
      facilities: Array.isArray(item.facilities)
        ? item.facilities.join(', ')
        : item.facilities || '',
      opening_hours: item.opening_hours || '',
      ticket_info: item.ticket_info || '',
      maps_url: item.maps_url || '',
      image_url: item.image_url || '',
      is_featured: Boolean(item.is_featured),
      is_placeholder: Boolean(item.is_placeholder),
    });
    setFormErrors({});
    setModalOpen(true);
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Nama destinasi wajib diisi.';
    if (!form.location.trim()) errs.location = 'Lokasi wajib diisi.';
    if (!form.description.trim()) errs.description = 'Deskripsi destinasi wajib diisi.';
    setFormErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSaving(true);
    const payload = {
      ...form,
      facilities: form.facilities
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
    };
    try {
      if (editing) {
        await api.updateTourism(editing.id, payload);
        showToast('Destinasi wisata berhasil diperbarui.');
      } else {
        await api.createTourism(payload);
        showToast('Destinasi wisata berhasil ditambahkan.');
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
      await api.deleteTourism(deleteTarget.id);
      showToast('Destinasi wisata berhasil dihapus.');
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
            Kelola Destinasi Wisata
          </h2>
          <p className="text-sm text-earth-600">
            Perbarui daftar tempat wisata, fasilitas, jam operasional, dan tautan Google Maps.
          </p>
        </div>
        <button type="button" onClick={openCreate} className="btn-primary self-start sm:self-auto">
          <Plus className="h-4 w-4" />
          Tambah Wisata
        </button>
      </div>

      <div className="relative max-w-md">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-earth-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Cari nama destinasi wisata..."
          className="input-field pl-10"
        />
      </div>

      {loading ? (
        <LoadingSpinner label="Memuat destinasi wisata..." />
      ) : error ? (
        <ErrorState message={error} onRetry={loadData} />
      ) : items.length === 0 ? (
        <EmptyState
          icon={Mountain}
          title="Belum ada destinasi wisata"
          description="Tambahkan destinasi wisata untuk ditampilkan di halaman Wisata."
        />
      ) : (
        <div className="overflow-hidden rounded-2xl border border-earth-200/80 bg-white shadow-card">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left text-sm">
              <thead className="border-b border-earth-100 bg-cream-100/80 text-xs font-semibold uppercase tracking-wide text-earth-700">
                <tr>
                  <th className="px-4 py-3.5">Destinasi</th>
                  <th className="px-4 py-3.5">Kategori</th>
                  <th className="px-4 py-3.5">Lokasi</th>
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
                        <p className="font-semibold text-forest-950">{item.name}</p>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="badge-soft">{item.category}</span>
                    </td>
                    <td className="px-4 py-3 text-earth-700">{item.location}</td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-1">
                        {item.is_featured && <span className="badge-earth">Rekomendasi</span>}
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
        title={editing ? 'Edit Destinasi Wisata' : 'Tambah Destinasi Wisata'}
        onClose={() => !saving && setModalOpen(false)}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label-field">
                Nama Destinasi <span className="text-red-600">*</span>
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
                <option value="Wisata Alam">Wisata Alam</option>
                <option value="Panorama Bukit">Panorama Bukit</option>
                <option value="Edukasi">Edukasi</option>
                <option value="Lainnya">Lainnya</option>
              </select>
            </div>
          </div>

          <div>
            <label className="label-field">
              Lokasi <span className="text-red-600">*</span>
            </label>
            <input
              type="text"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              className="input-field"
            />
            {formErrors.location && (
              <p className="mt-1 text-xs text-red-600">{formErrors.location}</p>
            )}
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
            <label className="label-field">Daya Tarik Utama</label>
            <textarea
              rows={2}
              value={form.attractions}
              onChange={(e) => setForm({ ...form, attractions: e.target.value })}
              className="input-field"
            />
          </div>

          <div>
            <label className="label-field">Fasilitas (pisahkan dengan koma)</label>
            <input
              type="text"
              value={form.facilities}
              onChange={(e) => setForm({ ...form, facilities: e.target.value })}
              className="input-field"
              placeholder="Area parkir, Gazebo, Jalur jalan kaki"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label-field">Jam Operasional</label>
              <input
                type="text"
                value={form.opening_hours}
                onChange={(e) => setForm({ ...form, opening_hours: e.target.value })}
                className="input-field"
                placeholder="Setiap hari, 06.00 – 17.00 WIB"
              />
            </div>
            <div>
              <label className="label-field">Informasi Tiket</label>
              <input
                type="text"
                value={form.ticket_info}
                onChange={(e) => setForm({ ...form, ticket_info: e.target.value })}
                className="input-field"
                placeholder="Konfirmasi di lokasi"
              />
            </div>
          </div>

          <div>
            <label className="label-field">Tautan Google Maps</label>
            <input
              type="url"
              value={form.maps_url}
              onChange={(e) => setForm({ ...form, maps_url: e.target.value })}
              className="input-field"
              placeholder="https://maps.google.com/..."
            />
          </div>

          <ImageUploadField
            label="Foto Utama Destinasi"
            value={form.image_url}
            onChange={(url) => setForm({ ...form, image_url: url })}
            folder="tourism"
          />

          <div className="flex flex-wrap gap-6 pt-1">
            <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-earth-800">
              <input
                type="checkbox"
                checked={form.is_featured}
                onChange={(e) => setForm({ ...form, is_featured: e.target.checked })}
                className="h-4 w-4 rounded border-earth-300 text-forest-700"
              />
              Jadikan rekomendasi unggulan
            </label>
            <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-earth-800">
              <input
                type="checkbox"
                checked={form.is_placeholder}
                onChange={(e) => setForm({ ...form, is_placeholder: e.target.checked })}
                className="h-4 w-4 rounded border-earth-300 text-amber-600"
              />
              Tandai sebagai placeholder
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
              {editing ? 'Simpan Perubahan' : 'Tambah Wisata'}
            </button>
          </div>
        </form>
      </AdminModal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Hapus Destinasi Wisata?"
        message={`Destinasi "${deleteTarget?.name}" akan dihapus permanen.`}
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
