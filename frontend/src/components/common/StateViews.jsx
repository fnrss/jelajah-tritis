import { AlertTriangle, Inbox, Loader2, RefreshCw, X } from 'lucide-react';
import { useEffect } from 'react';

export function LoadingSpinner({ label = 'Memuat data...' }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <Loader2 className="h-8 w-8 animate-spin text-forest-700" />
      <p className="mt-3 text-sm font-medium text-earth-600">{label}</p>
    </div>
  );
}

export function CardGridSkeleton({ count = 6, columns = 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' }) {
  return (
    <div className={`grid gap-6 ${columns}`}>
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="overflow-hidden rounded-2xl border border-earth-200/70 bg-white shadow-card"
        >
          <div className="aspect-[4/3] animate-pulse bg-cream-200/80" />
          <div className="space-y-3 p-5">
            <div className="h-4 w-24 animate-pulse rounded-full bg-forest-100" />
            <div className="h-5 w-3/4 animate-pulse rounded-lg bg-earth-100" />
            <div className="space-y-1.5">
              <div className="h-3.5 w-full animate-pulse rounded bg-cream-200" />
              <div className="h-3.5 w-5/6 animate-pulse rounded bg-cream-200" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function EmptyState({
  title = 'Belum ada data ditemukan',
  description = 'Coba ubah kata kunci pencarian atau pilih kategori lain.',
  action = null,
  icon: Icon = Inbox,
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-earth-300 bg-cream-100/60 px-6 py-16 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-forest-100 text-forest-700">
        <Icon className="h-7 w-7" />
      </div>
      <h3 className="mt-4 font-serif text-xl font-semibold text-forest-950">{title}</h3>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-earth-600">{description}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

export function ErrorState({
  message = 'Terjadi kendala saat memuat data dari server.',
  onRetry = null,
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-3xl border border-red-200 bg-red-50/70 px-6 py-14 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-100 text-red-700">
        <AlertTriangle className="h-6 w-6" />
      </div>
      <h3 className="mt-4 font-serif text-lg font-semibold text-red-950">Gagal Memuat Data</h3>
      <p className="mt-2 max-w-md text-sm text-red-800">{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-red-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-800"
        >
          <RefreshCw className="h-4 w-4" />
          Coba Lagi
        </button>
      )}
    </div>
  );
}

export function ConfirmDialog({
  open,
  title = 'Konfirmasi Penghapusan',
  message = 'Apakah Anda yakin ingin menghapus data ini? Tindakan ini tidak dapat dibatalkan.',
  confirmText = 'Ya, Hapus',
  cancelText = 'Batal',
  loading = false,
  onConfirm,
  onCancel,
}) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e) => {
      if (e.key === 'Escape' && !loading) onCancel?.();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, loading, onCancel]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-forest-950/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-md rounded-3xl border border-earth-200 bg-white p-6 shadow-elevated">
        <div className="flex items-start justify-between gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-red-100 text-red-700">
            <AlertTriangle className="h-5 w-5" />
          </div>
          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="rounded-lg p-1 text-earth-400 transition hover:bg-earth-100 hover:text-earth-800"
            aria-label="Tutup"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <h3 className="mt-4 font-serif text-xl font-semibold text-forest-950">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-earth-600">{message}</p>
        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="rounded-full border border-earth-200 px-5 py-2.5 text-sm font-semibold text-earth-800 transition hover:bg-earth-50 disabled:opacity-50"
          >
            {cancelText}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-full bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700 disabled:opacity-60"
          >
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}

export function LightboxModal({ item, onClose }) {
  useEffect(() => {
    if (!item) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-[95] flex items-center justify-center bg-forest-950/90 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="relative w-full max-w-4xl overflow-hidden rounded-3xl bg-forest-950 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur transition hover:bg-black/75"
          aria-label="Tutup tampilan foto"
        >
          <X className="h-5 w-5" />
        </button>
        <img
          src={item.image}
          alt={item.title}
          className="max-h-[75vh] w-full bg-black/40 object-contain"
        />
        {(item.title || item.description) && (
          <div className="border-t border-white/10 bg-forest-950 px-6 py-4 text-cream-50">
            {item.category && (
              <span className="inline-block rounded-full bg-forest-700/80 px-3 py-0.5 text-xs font-medium text-cream-100">
                {item.category}
              </span>
            )}
            <h4 className="mt-2 font-serif text-lg font-semibold">{item.title}</h4>
            {item.description && (
              <p className="mt-1 text-sm text-cream-200/85">{item.description}</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
