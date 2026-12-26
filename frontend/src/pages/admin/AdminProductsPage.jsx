import { useEffect, useState, useCallback } from 'react';
import { Loader2, Package, Pencil, Plus, Search, Trash2 } from 'lucide-react';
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
import { formatRupiah } from '../../utils/formatters';

const EMPTY_FORM = {
  umkm_id: '',
  name: '',
  price: '',
  unit: 'kemasan',
  description: '',
  notes: '',
  image_url: '/images/umkm-kuliner.jpg',
};

export function AdminProductsPage() {
  const { showToast } = useToast();
  const [products, setProducts] = useState([]);
  const [umkmList, setUmkmList] = useState([]);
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
      const [prodRes, umkmRes] = await Promise.all([
        api.getProducts({ search: search.trim() }),
        api.getUmkmList(),
      ]);
      setProducts(prodRes.data || []);
      setUmkmList(umkmRes.data || []);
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

  const umkmNameMap = Object.fromEntries(umkmList.map((u) => [u.id, u.name]));

  const openCreate = () => {
    setEditing(null);
    setForm({ ...EMPTY_FORM, umkm_id: umkmList[0]?.id || '' });
    setFormErrors({});
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setEditing(item);
    setForm({
      umkm_id: item.umkm_id || '',
      name: item.name || '',
      price: item.price ?? '',
      unit: item.unit || '',
      description: item.description || '',
      notes: item.notes || '',
      image_url: item.image_url || '',
    });
    setFormErrors({});
    setModalOpen(true);
  };

  const validate = () => {
    const errs = {};
    if (!form.umkm_id) errs.umkm_id = 'Pilih UMKM pemilik produk.';
    if (!form.name.trim()) errs.name = 'Nama produk wajib diisi.';
    if (!form.description.trim()) errs.description = 'Deskripsi produk wajib diisi.';
    setFormErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSaving(true);
    const payload = {
      ...form,
      price: form.price === '' ? null : Number(form.price),
    };
    try {
      if (editing) {
        await api.updateProduct(editing.id, payload);
        showToast('Produk UMKM berhasil diperbarui.');
      } else {
        await api.createProduct(payload);
        showToast('Produk UMKM berhasil ditambahkan.');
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
      await api.deleteProduct(deleteTarget.id);
      showToast('Produk UMKM berhasil dihapus.');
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
            Kelola Produk UMKM
          </h2>
          <p className="text-sm text-earth-600">
            Atur katalog produk, harga indikatif, dan foto produk untuk masing-masing UMKM.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          disabled={umkmList.length === 0}
          className="btn-primary self-start sm:self-auto"
        >
          <Plus className="h-4 w-4" />
          Tambah Produk
        </button>
      </div>

      <div className="relative max-w-md">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-earth-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Cari nama produk..."
          className="input-field pl-10"
        />
      </div>

      {loading ? (
        <LoadingSpinner label="Memuat produk UMKM..." />
      ) : error ? (
        <ErrorState message={error} onRetry={loadData} />
      ) : products.length === 0 ? (
        <EmptyState
          icon={Package}
          title="Belum ada produk"
          description="Tambahkan produk untuk melengkapi halaman detail UMKM."
        />
      ) : (
        <div className="overflow-hidden rounded-2xl border border-earth-200/80 bg-white shadow-card">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="border-b border-earth-100 bg-cream-100/80 text-xs font-semibold uppercase tracking-wide text-earth-700">
                <tr>
                  <th className="px-4 py-3.5">Produk</th>
                  <th className="px-4 py-3.5">UMKM</th>
                  <th className="px-4 py-3.5">Harga</th>
                  <th className="px-4 py-3.5 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-earth-100">
                {products.map((item) => (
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
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-earth-700">
                      {item.umkm_name || umkmNameMap[item.umkm_id] || '-'}
                    </td>
                    <td className="px-4 py-3 font-medium text-forest-900">
                      {formatRupiah(item.price)}
                      {item.unit ? (
                        <span className="text-xs font-normal text-earth-500"> / {item.unit}</span>
                      ) : null}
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
        title={editing ? 'Edit Produk UMKM' : 'Tambah Produk UMKM'}
        onClose={() => !saving && setModalOpen(false)}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label-field">
              UMKM Pemilik <span className="text-red-600">*</span>
            </label>
            <select
              value={form.umkm_id}
              onChange={(e) => setForm({ ...form, umkm_id: e.target.value })}
              className="input-field"
            >
              <option value="">— Pilih UMKM —</option>
              {umkmList.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.name} ({u.category})
                </option>
              ))}
            </select>
            {formErrors.umkm_id && (
              <p className="mt-1 text-xs text-red-600">{formErrors.umkm_id}</p>
            )}
          </div>

          <div>
            <label className="label-field">
              Nama Produk <span className="text-red-600">*</span>
            </label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="input-field"
              placeholder="Contoh: Gula Kelapa Cetak"
            />
            {formErrors.name && <p className="mt-1 text-xs text-red-600">{formErrors.name}</p>}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label-field">Harga Indikatif (Rp)</label>
              <input
                type="number"
                min="0"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                className="input-field"
                placeholder="Kosongkan jika sesuai kesepakatan"
              />
            </div>
            <div>
              <label className="label-field">Satuan</label>
              <input
                type="text"
                value={form.unit}
                onChange={(e) => setForm({ ...form, unit: e.target.value })}
                className="input-field"
                placeholder="kg / bungkus / buah"
              />
            </div>
          </div>

          <div>
            <label className="label-field">
              Deskripsi Produk <span className="text-red-600">*</span>
            </label>
            <textarea
              rows={4}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="input-field"
            />
            {formErrors.description && (
              <p className="mt-1 text-xs text-red-600">{formErrors.description}</p>
            )}
          </div>

          <div>
            <label className="label-field">Catatan Tambahan (Opsional)</label>
            <input
              type="text"
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              className="input-field"
              placeholder="Contoh: Harga dapat berubah sewaktu-waktu / perlu verifikasi"
            />
          </div>

          <ImageUploadField
            label="Foto Produk"
            value={form.image_url}
            onChange={(url) => setForm({ ...form, image_url: url })}
            folder="products"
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
              {editing ? 'Simpan Perubahan' : 'Tambah Produk'}
            </button>
          </div>
        </form>
      </AdminModal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Hapus Produk?"
        message={`Produk "${deleteTarget?.name}" akan dihapus dari katalog UMKM.`}
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
