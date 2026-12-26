import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  MessageCircle,
  Package,
  Phone,
  Store,
  User,
} from 'lucide-react';
import { api, resolveImageUrl } from '../../services/api';
import { ErrorState, LoadingSpinner, EmptyState } from '../../components/common/StateViews';
import { buildWhatsAppLink, formatRupiah } from '../../utils/formatters';

export function UmkmDetailPage() {
  const { id } = useParams();
  const [umkm, setUmkm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadDetail = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.getUmkmById(id);
      setUmkm(res.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDetail();
  }, [id]);

  if (loading) {
    return (
      <div className="pt-28 pb-20">
        <LoadingSpinner label="Memuat detail UMKM..." />
      </div>
    );
  }

  if (error || !umkm) {
    return (
      <div className="container-page pt-32 pb-20">
        <ErrorState message={error || 'Data UMKM tidak ditemukan.'} onRetry={loadDetail} />
        <div className="mt-6 text-center">
          <Link to="/umkm" className="btn-secondary">
            <ArrowLeft className="h-4 w-4" />
            Kembali ke Daftar UMKM
          </Link>
        </div>
      </div>
    );
  }

  const waUrl = buildWhatsAppLink(
    umkm.whatsapp || umkm.phone,
    `Halo pengelola ${umkm.name}, saya mendapatkan informasi dari website Jelajah Tritis dan ingin bertanya mengenai produk yang tersedia.`
  );

  return (
    <div className="pt-24 pb-20 sm:pt-28">
      <div className="container-page">
        <Link
          to="/umkm"
          className="inline-flex items-center gap-2 text-sm font-semibold text-forest-700 transition hover:text-forest-950"
        >
          <ArrowLeft className="h-4 w-4" />
          Kembali ke Katalog UMKM
        </Link>

        {/* Main Card */}
        <div className="mt-6 grid gap-8 rounded-3xl border border-earth-200/80 bg-white p-5 shadow-card sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl bg-cream-200">
              <img
                src={resolveImageUrl(umkm.image_url)}
                alt={umkm.name}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="badge-soft">{umkm.category}</span>
                {umkm.is_placeholder && (
                  <span className="badge-placeholder">Data contoh — perlu verifikasi</span>
                )}
              </div>

              <h1 className="mt-4 font-serif text-3xl font-semibold text-forest-950 sm:text-4xl">
                {umkm.name}
              </h1>

              <p className="mt-4 whitespace-pre-line text-base leading-relaxed text-earth-700">
                {umkm.description}
              </p>

              <dl className="mt-6 space-y-3 rounded-2xl bg-cream-100/80 p-5 text-sm">
                <div className="flex items-start gap-3">
                  <User className="mt-0.5 h-4 w-4 shrink-0 text-forest-700" />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wide text-earth-500">
                      Pemilik / Pengelola
                    </dt>
                    <dd className="font-medium text-forest-950">{umkm.owner_name}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-forest-700" />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wide text-earth-500">
                      Alamat
                    </dt>
                    <dd className="font-medium text-forest-950">{umkm.address}</dd>
                  </div>
                </div>
                {umkm.phone && (
                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-forest-700" />
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wide text-earth-500">
                        Kontak
                      </dt>
                      <dd className="font-medium text-forest-950">{umkm.phone}</dd>
                    </div>
                  </div>
                )}
              </dl>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              {(umkm.whatsapp || umkm.phone) && (
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp"
                >
                  <MessageCircle className="h-4 w-4" />
                  Hubungi via WhatsApp
                </a>
              )}
              <Link to="/kontak" className="btn-secondary">
                <Store className="h-4 w-4" />
                Info Pengelola Website
              </Link>
            </div>
          </div>
        </div>

        {/* Daftar Produk */}
        <section className="mt-14">
          <div className="flex items-center justify-between gap-4">
            <div>
              <span className="section-eyebrow">
                <Package className="h-3.5 w-3.5" />
                Daftar Produk
              </span>
              <h2 className="mt-2 font-serif text-2xl font-semibold text-forest-950 sm:text-3xl">
                Produk dari {umkm.name}
              </h2>
            </div>
          </div>

          {!umkm.products || umkm.products.length === 0 ? (
            <div className="mt-6">
              <EmptyState
                icon={Package}
                title="Belum ada produk tercatat"
                description="Produk untuk UMKM ini dapat ditambahkan oleh pengelola melalui Dashboard Admin."
              />
            </div>
          ) : (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {umkm.products.map((product) => (
                <Link
                  key={product.id}
                  to={`/produk/${product.id}`}
                  className="card-surface group flex flex-col overflow-hidden hover:-translate-y-1 hover:border-forest-300 hover:shadow-elevated"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-cream-200">
                    <img
                      src={resolveImageUrl(product.image_url || umkm.image_url)}
                      alt={product.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-serif text-lg font-semibold text-forest-950 group-hover:text-forest-700">
                      {product.name}
                    </h3>
                    <p className="mt-1 text-sm font-bold text-earth-700">
                      {formatRupiah(product.price)}
                      {product.unit ? (
                        <span className="font-normal text-earth-500"> / {product.unit}</span>
                      ) : null}
                    </p>
                    <p className="mt-2 line-clamp-2 flex-1 text-sm text-earth-600">
                      {product.description}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-forest-700">
                      Lihat Detail Produk
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
