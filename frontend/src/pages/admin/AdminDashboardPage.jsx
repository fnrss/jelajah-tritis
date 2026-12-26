import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Camera,
  Database,
  Landmark,
  Mail,
  Mountain,
  Package,
  Store,
} from 'lucide-react';
import { api } from '../../services/api';
import { ErrorState, LoadingSpinner } from '../../components/common/StateViews';
import { formatDateId } from '../../utils/formatters';

export function AdminDashboardPage() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadStats = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.getAdminStats();
      setStats(res.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStats();
  }, []);

  if (loading) return <LoadingSpinner label="Memuat ringkasan dashboard..." />;
  if (error) return <ErrorState message={error} onRetry={loadStats} />;

  const cards = [
    {
      label: 'Total UMKM',
      value: stats?.counts?.umkm ?? 0,
      icon: Store,
      to: '/admin/umkm',
      color: 'bg-forest-100 text-forest-800',
    },
    {
      label: 'Produk UMKM',
      value: stats?.counts?.products ?? 0,
      icon: Package,
      to: '/admin/produk',
      color: 'bg-cream-200 text-earth-800',
    },
    {
      label: 'Destinasi Wisata',
      value: stats?.counts?.tourism ?? 0,
      icon: Mountain,
      to: '/admin/wisata',
      color: 'bg-forest-100 text-forest-800',
    },
    {
      label: 'Budaya & Tradisi',
      value: stats?.counts?.culture ?? 0,
      icon: Landmark,
      to: '/admin/budaya',
      color: 'bg-cream-200 text-earth-800',
    },
    {
      label: 'Foto Galeri',
      value: stats?.counts?.gallery ?? 0,
      icon: Camera,
      to: '/admin/galeri',
      color: 'bg-forest-100 text-forest-800',
    },
    {
      label: 'Pesan Belum Dibaca',
      value: stats?.counts?.unread_messages ?? 0,
      icon: Mail,
      to: '/admin/pesan',
      color: 'bg-amber-100 text-amber-800',
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h2 className="font-serif text-2xl font-semibold text-forest-950 sm:text-3xl">
            Ringkasan Data Jelajah Tritis
          </h2>
          <p className="mt-1 text-sm text-earth-600">
            Kelola seluruh konten profil desa, UMKM, wisata, budaya, galeri, dan pesan pengunjung.
          </p>
        </div>
        <span className="inline-flex items-center gap-2 self-start rounded-full border border-forest-200 bg-forest-50 px-3.5 py-1.5 text-xs font-semibold text-forest-800">
          <Database className="h-3.5 w-3.5" />
          Mode Penyimpanan: {stats?.storage_mode || 'Lokal JSON'}
        </span>
      </div>

      {/* Stat Cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.label}
              to={card.to}
              className="card-surface group flex items-center justify-between p-5 hover:-translate-y-0.5 hover:border-forest-300"
            >
              <div className="flex items-center gap-4">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl ${card.color}`}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-earth-500">
                    {card.label}
                  </p>
                  <p className="mt-0.5 font-serif text-3xl font-bold text-forest-950">
                    {card.value}
                  </p>
                </div>
              </div>
              <ArrowRight className="h-5 w-5 text-earth-400 transition-transform group-hover:translate-x-1 group-hover:text-forest-700" />
            </Link>
          );
        })}
      </div>

      {/* Quick Actions & Recent Messages */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="card-surface p-6 lg:col-span-5">
          <h3 className="font-serif text-lg font-semibold text-forest-950">Aksi Cepat</h3>
          <div className="mt-4 grid gap-2.5">
            {[
              { label: 'Kelola Data UMKM', to: '/admin/umkm' },
              { label: 'Kelola Produk UMKM', to: '/admin/produk' },
              { label: 'Kelola Destinasi Wisata', to: '/admin/wisata' },
              { label: 'Kelola Budaya & Tradisi', to: '/admin/budaya' },
              { label: 'Perbarui Profil Padukuhan', to: '/admin/profil' },
              { label: 'Perbarui Informasi Kontak', to: '/admin/kontak' },
            ].map((act) => (
              <Link
                key={act.to}
                to={act.to}
                className="flex items-center justify-between rounded-xl border border-earth-200/80 bg-cream-50 px-4 py-3 text-sm font-medium text-forest-950 transition hover:border-forest-400 hover:bg-forest-50"
              >
                {act.label}
                <ArrowRight className="h-4 w-4 text-forest-700" />
              </Link>
            ))}
          </div>
        </div>

        <div className="card-surface p-6 lg:col-span-7">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-lg font-semibold text-forest-950">
              Pesan Pengunjung Terbaru
            </h3>
            <Link
              to="/admin/pesan"
              className="text-xs font-semibold text-forest-700 hover:underline"
            >
              Lihat Semua
            </Link>
          </div>
          {!stats?.recent_messages?.length ? (
            <p className="mt-6 text-sm text-earth-500">Belum ada pesan masuk dari pengunjung.</p>
          ) : (
            <ul className="mt-4 divide-y divide-earth-100">
              {stats.recent_messages.map((msg) => (
                <li key={msg.id} className="py-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-forest-950">
                      {msg.name}{' '}
                      {!msg.is_read && (
                        <span className="ml-1.5 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800">
                          Baru
                        </span>
                      )}
                    </p>
                    <span className="text-xs text-earth-500">{formatDateId(msg.created_at)}</span>
                  </div>
                  <p className="mt-0.5 text-xs font-medium text-earth-700">{msg.subject}</p>
                  <p className="mt-1 line-clamp-1 text-xs text-earth-500">{msg.message}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
