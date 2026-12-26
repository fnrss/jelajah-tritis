import { useEffect, useState, useCallback } from 'react';
import { Camera, Loader2, Pencil, Plus, Search, Trash2 } from 'lucide-react';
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
  title: '',
  category: 'Wisata',
  description: '',
  image_url: '',
};

export function AdminGalleryPage() {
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
      const res = await api.getGallery({ search: search.trim() });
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
      title: item.title || '',
      category: item.category || 'Wisata',
      description: item.description || '',
      image_url: item.image_url || '',
    });
    setFormErrors({});
    setModalOpen(true);
  };

  const validate = () => {
    const errs = {};
    if (!form.title.trim()) errs.title = 'Judul foto wajib diisi.';
    if (!form.image_url.trim()) errs.image_url = 'Gambar wajib diunggah atau diisi URL.';
    setFormErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSaving(true);
    try {
      if (editing) {
        await api.updateGallery(editing.id, form);
        showToast('Foto galeri berhasil diperbarui.');
      } else {
        await api.createGallery(form);
        showToast('Foto baru berhasil ditambahkan ke galeri.');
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
      await api.deleteGallery(deleteTarget.id);
      showToast('Foto galeri berhasil dihapus.');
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
          <h2 className="font-serif text-2xl font-semibold text-forest-950">Kelola Galeri Foto</h2>
          <p className="text-sm text-earth-600">
            Unggah dan kategorikan dokumentasi visual potensi Padukuhan Tritis.
          </p>
        </div>
        <button type="button" onClick={openCreate} className="btn-primary self-start sm:self-auto">
          <Plus className="h-4 w-4" />
          Tambah Foto
        </button>
      </div>

      <div className="relative max-w-md">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-earth-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Cari judul foto..."
          className="input-field pl-10"
        />
      </div>

      {loading ? (
        <LoadingSpinner label="Memuat galeri foto..." />
      ) : error ? (
        <ErrorState message={error} onRetry={loadData} />
      ) : items.length === 0 ? (
        <EmptyState
          icon={Camera}
          title="Galeri masih kosong"
          description="Unggah dokumentasi pertama Anda untuk tampil di halaman Galeri."
        />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="overflow-hidden rounded-2xl border border-earth-200/80 bg-white shadow-card"
            >
              <img
                src={resolveImageUrl(item.image_url)}
                alt={item.title}
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="p-4">
                <span className="badge-soft">{item.category}</span>
                <h3 className="mt-2 font-serif text-base font-semibold text-forest-950">
                  {item.title}
                </h3>
                {item.description && (
                  <p className="mt-1 line-clamp-2 text-xs text-earth-600">{item.description}</p>
                )}
                <div className="mt-4 flex items-center justify-end gap-2 border-t border-earth-100 pt-3">
                  <button
                    type="button"
                    onClick={() => openEdit(item)}
                    className="inline-flex items-center gap-1 rounded-lg border border-earth-200 px-3 py-1.5 text-xs font-semibold text-forest-800 hover:bg-forest-50"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(item)}
                    className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Hapus
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <AdminModal
        open={modalOpen}
        title={editing ? 'Edit Foto Galeri' : 'Tambah Foto Galeri'}
        onClose={() => !saving && setModalOpen(false)}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label-field">
                Judul Foto <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="input-field"
              />
              {formErrors.title && <p className="mt-1 text-xs text-red-600">{formErrors.title}</p>}
            </div>
            <div>
              <label className="label-field">Kategori</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="input-field"
              >
                <option value="UMKM">UMKM</option>
                <option value="Wisata">Wisata</option>
                <option value="Budaya">Budaya</option>
                <option value="Kegiatan Masyarakat">Kegiatan Masyarakat</option>
              </select>
            </div>
          </div>

          <div>
            <label className="label-field">Keterangan Foto</label>
            <textarea
              rows={2}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="input-field"
            />
          </div>

          <ImageUploadField
            label="Unggah Foto *"
            value={form.image_url}
            onChange={(url) => setForm({ ...form, image_url: url })}
            folder="gallery"
            error={formErrors.image_url}
          />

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
              {editing ? 'Simpan Perubahan' : 'Simpan Foto'}
            </button>
          </div>
        </form>
      </AdminModal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Hapus Foto Galeri?"
        message={`Foto "${deleteTarget?.title}" akan dihapus dari galeri publik.`}
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
