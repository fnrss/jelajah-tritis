import { useEffect, useState, useCallback } from 'react';
import { Check, Mail, Phone, Trash2 } from 'lucide-react';
import { api } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import {
  ConfirmDialog,
  EmptyState,
  ErrorState,
  LoadingSpinner,
} from '../../components/common/StateViews';
import { formatDateId } from '../../utils/formatters';

export function AdminMessagesPage() {
  const { showToast } = useToast();
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const loadMessages = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.getMessages();
      setMessages(res.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadMessages();
  }, [loadMessages]);

  const handleMarkRead = async (id) => {
    try {
      await api.markMessageRead(id);
      setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, is_read: true } : m)));
      showToast('Pesan ditandai sudah dibaca.', 'info');
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await api.deleteMessage(deleteTarget.id);
      showToast('Pesan berhasil dihapus.');
      setDeleteTarget(null);
      loadMessages();
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-2xl font-semibold text-forest-950">Pesan Masuk Pengunjung</h2>
        <p className="text-sm text-earth-600">
          Daftar pertanyaan dan pesan yang dikirimkan melalui formulir halaman Kontak.
        </p>
      </div>

      {loading ? (
        <LoadingSpinner label="Memuat pesan masuk..." />
      ) : error ? (
        <ErrorState message={error} onRetry={loadMessages} />
      ) : messages.length === 0 ? (
        <EmptyState
          icon={Mail}
          title="Belum ada pesan masuk"
          description="Pesan dari pengunjung yang mengisi formulir kontak akan tampil di sini."
        />
      ) : (
        <div className="space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`card-surface p-5 ${
                msg.is_read ? '' : 'border-forest-300 bg-forest-50/30'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-serif text-lg font-semibold text-forest-950">
                      {msg.subject}
                    </h3>
                    {!msg.is_read && (
                      <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-800">
                        Belum Dibaca
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-xs text-earth-600">
                    Dari <strong className="text-forest-950">{msg.name}</strong> ({msg.email})
                    {msg.phone && (
                      <span className="ml-2 inline-flex items-center gap-1">
                        <Phone className="h-3 w-3" />
                        {msg.phone}
                      </span>
                    )}
                  </p>
                </div>
                <span className="text-xs text-earth-500">{formatDateId(msg.created_at)}</span>
              </div>

              <p className="mt-3 whitespace-pre-line rounded-xl bg-white/80 p-4 text-sm leading-relaxed text-earth-800">
                {msg.message}
              </p>

              <div className="mt-4 flex items-center justify-end gap-2">
                {!msg.is_read && (
                  <button
                    type="button"
                    onClick={() => handleMarkRead(msg.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-forest-200 bg-white px-3 py-1.5 text-xs font-semibold text-forest-800 hover:bg-forest-50"
                  >
                    <Check className="h-3.5 w-3.5" />
                    Tandai Dibaca
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setDeleteTarget(msg)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Hapus
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Hapus Pesan?"
        message={`Pesan dari "${deleteTarget?.name}" akan dihapus permanen.`}
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
