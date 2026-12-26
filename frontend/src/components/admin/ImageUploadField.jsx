import { useState, useRef } from 'react';
import { Image as ImageIcon, Loader2, Upload, X } from 'lucide-react';
import { api, resolveImageUrl } from '../../services/api';
import { useToast } from '../../context/ToastContext';

export function ImageUploadField({
  label = 'Foto / Gambar',
  value,
  onChange,
  folder = 'general',
  error = '',
  helperText = 'Unggah gambar (JPG, PNG, WEBP, maks. 5 MB) atau masukkan URL gambar.',
}) {
  const [uploading, setUploading] = useState(false);
  const inputRef = useRef(null);
  const { showToast } = useToast();

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      showToast('File harus berupa gambar (JPG, PNG, atau WEBP).', 'error');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      showToast('Ukuran gambar maksimal 5 MB.', 'error');
      return;
    }

    setUploading(true);
    try {
      const res = await api.uploadImage(file, folder);
      if (res?.url) {
        onChange(res.url);
        showToast('Gambar berhasil diunggah.');
      }
    } catch (err) {
      showToast(err.message || 'Gagal mengunggah gambar.', 'error');
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  return (
    <div className="space-y-2">
      <label className="label-field mb-0">{label}</label>
      <div className="flex flex-col gap-3 rounded-2xl border border-dashed border-earth-300 bg-cream-50/70 p-4 sm:flex-row sm:items-center">
        <div className="relative h-24 w-32 shrink-0 overflow-hidden rounded-xl border border-earth-200 bg-white">
          {value ? (
            <>
              <img
                src={resolveImageUrl(value)}
                alt="Pratinjau"
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => onChange('')}
                className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80"
                aria-label="Hapus gambar"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </>
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center text-earth-400">
              <ImageIcon className="h-6 w-6" />
              <span className="mt-1 text-[10px]">Pratinjau</span>
            </div>
          )}
        </div>

        <div className="flex-1 space-y-2">
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            onChange={handleFileChange}
            className="hidden"
          />
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              disabled={uploading}
              className="inline-flex items-center gap-2 rounded-full bg-forest-700 px-4 py-2 text-xs font-semibold text-white transition hover:bg-forest-800 disabled:opacity-60"
            >
              {uploading ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Upload className="h-3.5 w-3.5" />
              )}
              {uploading ? 'Mengunggah...' : 'Unggah Gambar'}
            </button>
          </div>
          <input
            type="text"
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            placeholder="/images/... atau https://..."
            className="input-field py-2 text-xs"
          />
          <p className="text-[11px] text-earth-500">{helperText}</p>
        </div>
      </div>
      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
}
