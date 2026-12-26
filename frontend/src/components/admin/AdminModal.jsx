import { useEffect } from 'react';
import { X } from 'lucide-react';

export function AdminModal({ open, title, subtitle, onClose, children, maxWidth = 'max-w-2xl' }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center overflow-y-auto bg-forest-950/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
    >
      <div
        className={`relative my-8 w-full ${maxWidth} overflow-hidden rounded-3xl border border-earth-200 bg-white shadow-elevated`}
      >
        <div className="flex items-start justify-between gap-4 border-b border-earth-100 px-6 py-4">
          <div>
            <h3 className="font-serif text-xl font-semibold text-forest-950">{title}</h3>
            {subtitle && <p className="mt-0.5 text-xs text-earth-600">{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-1.5 text-earth-500 transition hover:bg-earth-100 hover:text-earth-900"
            aria-label="Tutup form"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="max-h-[78vh] overflow-y-auto px-6 py-5">{children}</div>
      </div>
    </div>
  );
}
