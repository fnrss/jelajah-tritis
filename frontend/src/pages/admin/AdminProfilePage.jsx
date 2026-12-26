import { useEffect, useState } from 'react';
import { Loader2, Plus, Save, Trash2 } from 'lucide-react';
import { api } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { ImageUploadField } from '../../components/admin/ImageUploadField';
import { ErrorState, LoadingSpinner } from '../../components/common/StateViews';

export function AdminProfilePage() {
  const { showToast } = useToast();
  const [form, setForm] = useState({
    title: '',
    history: '',
    geography: '',
    community_life: '',
    potential_summary: '',
    administrative_notes: '',
    hero_image_url: '/images/profil-landscape.jpg',
    documentation_images: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const loadProfile = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.getProfile();
      if (res.data) {
        setForm({
          title: res.data.title || '',
          history: res.data.history || '',
          geography: res.data.geography || '',
          community_life: res.data.community_life || '',
          potential_summary: res.data.potential_summary || '',
          administrative_notes: res.data.administrative_notes || '',
          hero_image_url: res.data.hero_image_url || '/images/profil-landscape.jpg',
          documentation_images: Array.isArray(res.data.documentation_images)
            ? res.data.documentation_images.map((d) =>
                typeof d === 'string' ? { url: d, caption: '' } : d
              )
            : [],
        });
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProfile();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.history.trim() || !form.geography.trim()) {
      showToast('Sejarah singkat dan letak geografis wajib diisi.', 'error');
      return;
    }
    setSaving(true);
    try {
      await api.updateProfile(form);
      showToast('Profil Padukuhan Tritis berhasil diperbarui.');
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const addDocImage = () => {
    setForm((prev) => ({
      ...prev,
      documentation_images: [...prev.documentation_images, { url: '', caption: '' }],
    }));
  };

  const updateDocImage = (index, field, value) => {
    setForm((prev) => {
      const next = [...prev.documentation_images];
      next[index] = { ...next[index], [field]: value };
      return { ...prev, documentation_images: next };
    });
  };

  const removeDocImage = (index) => {
    setForm((prev) => ({
      ...prev,
      documentation_images: prev.documentation_images.filter((_, i) => i !== index),
    }));
  };

  if (loading) return <LoadingSpinner label="Memuat data profil desa..." />;
  if (error) return <ErrorState message={error} onRetry={loadProfile} />;

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h2 className="font-serif text-2xl font-semibold text-forest-950">
          Kelola Profil Padukuhan Tritis
        </h2>
        <p className="text-sm text-earth-600">
          Perbarui informasi sejarah, geografis, kehidupan masyarakat, dan dokumentasi wilayah
          sesuai data resmi yang telah terverifikasi.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="card-surface space-y-6 p-6 sm:p-8">
        <div>
          <label className="label-field">Judul Bagian Sejarah</label>
          <input
            type="text"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="input-field"
          />
        </div>

        <ImageUploadField
          label="Foto Utama Profil Wilayah"
          value={form.hero_image_url}
          onChange={(url) => setForm({ ...form, hero_image_url: url })}
          folder="profile"
        />

        <div>
          <label className="label-field">
            Sejarah Singkat Padukuhan Tritis <span className="text-red-600">*</span>
          </label>
          <textarea
            rows={5}
            value={form.history}
            onChange={(e) => setForm({ ...form, history: e.target.value })}
            className="input-field"
          />
        </div>

        <div>
          <label className="label-field">
            Letak Geografis & Kondisi Wilayah <span className="text-red-600">*</span>
          </label>
          <textarea
            rows={4}
            value={form.geography}
            onChange={(e) => setForm({ ...form, geography: e.target.value })}
            className="input-field"
          />
        </div>

        <div>
          <label className="label-field">Kehidupan Masyarakat</label>
          <textarea
            rows={4}
            value={form.community_life}
            onChange={(e) => setForm({ ...form, community_life: e.target.value })}
            className="input-field"
          />
        </div>

        <div>
          <label className="label-field">Potensi Alam & Sosial Masyarakat</label>
          <textarea
            rows={4}
            value={form.potential_summary}
            onChange={(e) => setForm({ ...form, potential_summary: e.target.value })}
            className="input-field"
          />
        </div>

        <div>
          <label className="label-field">Catatan Data Administratif</label>
          <textarea
            rows={2}
            value={form.administrative_notes}
            onChange={(e) => setForm({ ...form, administrative_notes: e.target.value })}
            className="input-field"
          />
        </div>

        <div className="space-y-4 border-t border-earth-100 pt-5">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-lg font-semibold text-forest-950">
              Foto Dokumentasi Wilayah
            </h3>
            <button type="button" onClick={addDocImage} className="btn-secondary py-2 text-xs">
              <Plus className="h-3.5 w-3.5" />
              Tambah Foto
            </button>
          </div>

          {form.documentation_images.map((doc, idx) => (
            <div
              key={idx}
              className="space-y-3 rounded-2xl border border-earth-200 bg-cream-50/70 p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <input
                  type="text"
                  value={doc.caption}
                  onChange={(e) => updateDocImage(idx, 'caption', e.target.value)}
                  placeholder="Keterangan foto dokumentasi..."
                  className="input-field py-2 text-sm"
                />
                <button
                  type="button"
                  onClick={() => removeDocImage(idx)}
                  className="rounded-lg border border-red-200 p-2 text-red-600 hover:bg-red-50"
                  title="Hapus foto"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <ImageUploadField
                label={`Foto #${idx + 1}`}
                value={doc.url}
                onChange={(url) => updateDocImage(idx, 'url', url)}
                folder="profile"
              />
            </div>
          ))}
        </div>

        <div className="flex justify-end border-t border-earth-100 pt-5">
          <button type="submit" disabled={saving} className="btn-primary">
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            {saving ? 'Menyimpan...' : 'Simpan Profil Desa'}
          </button>
        </div>
      </form>
    </div>
  );
}
