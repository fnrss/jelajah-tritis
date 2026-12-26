import { createContext, useContext, useState, useCallback } from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const showToast = useCallback(
    (message, type = 'success', duration = 3800) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev, { id, message, type }]);
      if (duration > 0) {
        setTimeout(() => removeToast(id), duration);
      }
    },
    [removeToast]
  );

  const iconFor = (type) => {
    if (type === 'error') return <AlertCircle className="h-5 w-5 shrink-0 text-red-600" />;
    if (type === 'info') return <Info className="h-5 w-5 shrink-0 text-forest-700" />;
    return <CheckCircle2 className="h-5 w-5 shrink-0 text-forest-700" />;
  };

  const styleFor = (type) => {
    if (type === 'error') return 'border-red-200 bg-red-50 text-red-900';
    if (type === 'info') return 'border-forest-200 bg-cream-50 text-forest-950';
    return 'border-forest-200 bg-white text-forest-950';
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div
        aria-live="polite"
        className="pointer-events-none fixed bottom-5 right-5 z-[100] flex max-w-sm flex-col gap-2.5"
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-start gap-3 rounded-2xl border px-4 py-3 shadow-elevated transition-all ${styleFor(
              toast.type
            )}`}
          >
            {iconFor(toast.type)}
            <p className="flex-1 text-sm font-medium leading-snug">{toast.message}</p>
            <button
              type="button"
              onClick={() => removeToast(toast.id)}
              className="rounded-lg p-0.5 text-earth-500 transition hover:bg-black/5 hover:text-earth-900"
              aria-label="Tutup notifikasi"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error('useToast harus digunakan di dalam ToastProvider');
  }
  return ctx;
}
