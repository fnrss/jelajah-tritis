import { useEffect, useState } from 'react';
import { Loader2, Save } from 'lucide-react';
import { api } from '../../services/api';
import { useSite } from '../../context/SiteContext';
import { useToast } from '../../context/ToastContext';
import { ErrorState, LoadingSpinner } from '../../components/common/StateViews';

export function AdminContactPage() {
  const { showToast } = useToast();
  const { refreshContact } = useSite();
  const [form, setForm] = useState({
    manager_name: '',
    address: '',
    postal_code: '',
    phone: '',
    whatsapp: '',
    email: '',
    hours: '',
    instagram: '',
    maps_embed_url: '',
    maps_link_url: '',
    is_placeholder: false,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const loadContact = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.getContact();
      if (res.data) {
        setForm({
          manager_name: res.data.manager_name || '',
          address: res.data.address || '',
          postal_code: res.data.postal_code || '',
          phone: res.data.phone || '',
          whatsapp: res.data.whatsapp || '',
          email: res.data.email || '',
          hours: res.data.hours || '',
          instagram: res.data.instagram || '',
          maps_embed_url: res.data.maps_embed_url || '',
          maps_link_url: res.data.maps_link_url || '',
          is_placeholder: Boolean(res.data.is_placeholder),
        });
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadContact();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.address.trim()) {
      showToast('Alamat wilayah wajib diisi.', 'error');
      return;
    }
    setSaving(true);
    try {
      await api.updateContact(form);
      await refreshContact();
      showToast('Informasi kontak berhasil diperbarui.');
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingSpinner label="Memuat informasi kontak..." />;
  if (error) return <ErrorState message={error} onRetry={loadContact} />;

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h2 className="font-serif text-2xl font-semibold text-forest-950">
          Kelola Informasi Kontak
        </h2>
        <p className="text-sm text-earth-600">
          Perubahan akan langsung tampil pada halaman Kontak dan bagian Footer website.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="card-surface space-y-5 p-6 sm:p-8">
        <div>
          <label className="label-field">Nama Pengelola Website</label>
          <input
            type="text"
            value={form.manager_name}
            onChange={(e) => setForm({ ...form, manager_name: e.target.value })}
            className="input-field"
          />
        </div>

        <div>
          <label className="label-field">
            Alamat Lengkap <span className="text-red-600">*</span>
          </label>
          <textarea
            rows={2}
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
            className="input-field"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label-field">Kode Pos</label>
            <input
              type="text"
              value={form.postal_code}
              onChange={(e) => setForm({ ...form, postal_code: e.target.value })}
              className="input-field"
            />
          </div>
          <div>
            <label className="label-field">Jam Layanan Informasi</label>
            <input
              type="text"
              value={form.hours}
              onChange={(e) => setForm({ ...form, hours: e.target.value })}
              className="input-field"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label-field">Nomor Telepon</label>
            <input
              type="text"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="input-field"
            />
          </div>
          <div>
            <label className="label-field">Nomor WhatsApp (Format 62...)</label>
            <input
              type="text"
              value={form.whatsapp}
              onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
              className="input-field"
              placeholder="62812xxxxxxxx"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label-field">Email Pengelola</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="input-field"
            />
          </div>
          <div>
            <label className="label-field">Akun Instagram</label>
            <input
              type="text"
              value={form.instagram}
              onChange={(e) => setForm({ ...form, instagram: e.target.value })}
              className="input-field"
            />
          </div>
        </div>

        <div>
          <label className="label-field">URL Embed Google Maps (iframe src)</label>
          <input
            type="url"
            value={form.maps_embed_url}
            onChange={(e) => setForm({ ...form, maps_embed_url: e.target.value })}
            className="input-field"
          />
        </div>

        <div>
          <label className="label-field">Tautan Google Maps (Petunjuk Arah)</label>
          <input
            type="url"
            value={form.maps_link_url}
            onChange={(e) => setForm({ ...form, maps_link_url: e.target.value })}
            className="input-field"
          />
        </div>

        <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-earth-800">
          <input
            type="checkbox"
            checked={form.is_placeholder}
            onChange={(e) => setForm({ ...form, is_placeholder: e.target.checked })}
            className="h-4 w-4 rounded border-earth-300 text-amber-600"
          />
          Tandai kontak sebagai placeholder (perlu verifikasi)
        </label>

        <div className="flex justify-end border-t border-earth-100 pt-5">
          <button type="submit" disabled={saving} className="btn-primary">
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            {saving ? 'Menyimpan...' : 'Simpan Kontak'}
          </button>
        </div>
      </form>
    </div>
  );
}
