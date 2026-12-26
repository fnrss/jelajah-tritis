import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, MessageCircle, Package, Store, Tag } from 'lucide-react';
import { api, resolveImageUrl } from '../../services/api';
import { ErrorState, LoadingSpinner } from '../../components/common/StateViews';
import { buildWhatsAppLink, formatRupiah } from '../../utils/formatters';

export function ProductDetailPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadProduct = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.getProductById(id);
      setProduct(res.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="pt-28 pb-20">
        <LoadingSpinner label="Memuat detail produk..." />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="container-page pt-32 pb-20">
        <ErrorState message={error || 'Produk tidak ditemukan.'} onRetry={loadProduct} />
        <div className="mt-6 text-center">
          <Link to="/umkm" className="btn-secondary">
            <ArrowLeft className="h-4 w-4" />
            Kembali ke Katalog UMKM
          </Link>
        </div>
      </div>
    );
  }

  const umkm = product.umkm || null;
  const waNumber = umkm?.whatsapp || umkm?.phone || '';
  const waUrl = buildWhatsAppLink(
    waNumber,
    `Halo ${umkm?.name || 'pengelola'}, saya tertarik dengan produk "${product.name}" yang ditampilkan di Jelajah Tritis. Apakah stok tersedia?`
  );

  return (
    <div className="pt-24 pb-20 sm:pt-28">
      <div className="container-page">
        <div className="flex flex-wrap items-center gap-2 text-sm text-earth-600">
          <Link to="/umkm" className="hover:text-forest-800">
            UMKM
          </Link>
          <span>/</span>
          {umkm && (
            <>
              <Link to={`/umkm/${umkm.id}`} className="hover:text-forest-800">
                {umkm.name}
              </Link>
              <span>/</span>
            </>
          )}
          <span className="font-medium text-forest-950">{product.name}</span>
        </div>

        <div className="mt-6 grid gap-8 rounded-3xl border border-earth-200/80 bg-white p-5 shadow-card sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl bg-cream-200">
              <img
                src={resolveImageUrl(product.image_url || umkm?.image_url)}
                alt={product.name}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                {umkm?.category && <span className="badge-soft">{umkm.category}</span>}
                <span className="badge-earth">
                  <Package className="h-3 w-3" />
                  Produk Lokal
                </span>
              </div>

              <h1 className="mt-4 font-serif text-3xl font-semibold text-forest-950 sm:text-4xl">
                {product.name}
              </h1>

              <div className="mt-4 flex items-baseline gap-2">
                <Tag className="h-4 w-4 text-earth-600" />
                <p className="text-2xl font-bold text-forest-800">
                  {formatRupiah(product.price)}
                </p>
                {product.unit && <span className="text-sm text-earth-600">/ {product.unit}</span>}
              </div>

              <p className="mt-5 whitespace-pre-line text-base leading-relaxed text-earth-700">
                {product.description}
              </p>

              {product.notes && (
                <div className="mt-5 rounded-2xl border border-amber-200 bg-amber-50/70 p-4 text-sm text-amber-950">
                  {product.notes}
                </div>
              )}

              {umkm && (
                <Link
                  to={`/umkm/${umkm.id}`}
                  className="mt-6 flex items-center gap-4 rounded-2xl border border-earth-200 bg-cream-100/70 p-4 transition hover:border-forest-400"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-forest-800 text-cream-50">
                    <Store className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold uppercase tracking-wide text-earth-500">
                      Diproduksi oleh
                    </p>
                    <p className="truncate font-serif text-base font-semibold text-forest-950">
                      {umkm.name}
                    </p>
                    <p className="truncate text-xs text-earth-600">{umkm.owner_name}</p>
                  </div>
                </Link>
              )}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {waNumber && (
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp"
                >
                  <MessageCircle className="h-4 w-4" />
                  Pesan / Tanya via WhatsApp
                </a>
              )}
              {umkm && (
                <Link to={`/umkm/${umkm.id}`} className="btn-secondary">
                  <ArrowLeft className="h-4 w-4" />
                  Kembali ke UMKM
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
