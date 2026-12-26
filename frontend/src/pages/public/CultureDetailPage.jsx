import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, Landmark, MapPin, ScrollText } from 'lucide-react';
import { api, resolveImageUrl } from '../../services/api';
import { ErrorState, LightboxModal, LoadingSpinner } from '../../components/common/StateViews';

export function CultureDetailPage() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [lightboxItem, setLightboxItem] = useState(null);

  const loadDetail = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.getCultureById(id);
      setItem(res.data);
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
        <LoadingSpinner label="Memuat informasi budaya..." />
      </div>
    );
  }

  if (error || !item) {
    return (
      <div className="container-page pt-32 pb-20">
        <ErrorState message={error || 'Data budaya tidak ditemukan.'} onRetry={loadDetail} />
        <div className="mt-6 text-center">
          <Link to="/budaya" className="btn-secondary">
            <ArrowLeft className="h-4 w-4" />
            Kembali ke Daftar Budaya
          </Link>
        </div>
      </div>
    );
  }

  const galleryImages = Array.isArray(item.gallery_images) ? item.gallery_images : [];

  return (
    <div className="pt-24 pb-20 sm:pt-28">
      <div className="container-page">
        <Link
          to="/budaya"
          className="inline-flex items-center gap-2 text-sm font-semibold text-earth-700 transition hover:text-earth-950"
        >
          <ArrowLeft className="h-4 w-4" />
          Kembali ke Budaya & Tradisi
        </Link>

        <article className="mt-6 overflow-hidden rounded-3xl border border-earth-200/80 bg-white shadow-card">
          <div className="relative h-[300px] sm:h-[400px]">
            <img
              src={resolveImageUrl(item.image_url)}
              alt={item.name}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-earth-950/85 via-earth-950/30 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-cream-50 sm:bottom-8 sm:left-8">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-earth-700 px-3 py-1 text-xs font-semibold">
                  <Landmark className="h-3.5 w-3.5" />
                  {item.category}
                </span>
                {item.is_placeholder && (
                  <span className="rounded-full border border-amber-300 bg-amber-100/95 px-3 py-1 text-xs font-semibold text-amber-950">
                    Contoh Data — Perlu Verifikasi
                  </span>
                )}
              </div>
              <h1 className="mt-3 font-serif text-3xl font-semibold sm:text-4xl lg:text-5xl">
                {item.name}
              </h1>
            </div>
          </div>

          <div className="grid gap-10 p-6 sm:p-8 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-8">
              <div>
                <h2 className="font-serif text-2xl font-semibold text-forest-950">Deskripsi</h2>
                <p className="mt-3 whitespace-pre-line text-base leading-relaxed text-earth-700">
                  {item.description}
                </p>
              </div>

              {item.history && (
                <div>
                  <h2 className="flex items-center gap-2 font-serif text-2xl font-semibold text-forest-950">
                    <ScrollText className="h-5 w-5 text-earth-600" />
                    Sejarah Singkat
                  </h2>
                  <p className="mt-3 whitespace-pre-line text-base leading-relaxed text-earth-700">
                    {item.history}
                  </p>
                </div>
              )}

              {galleryImages.length > 0 && (
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-forest-950">
                    Galeri Dokumentasi Budaya
                  </h2>
                  <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
                    {galleryImages.map((imgUrl, idx) => (
                      <button
                        key={`${imgUrl}-${idx}`}
                        type="button"
                        onClick={() =>
                          setLightboxItem({
                            image: resolveImageUrl(imgUrl),
                            title: `${item.name} — Dokumentasi ${idx + 1}`,
                            category: item.category,
                          })
                        }
                        className="group overflow-hidden rounded-2xl border border-earth-200 bg-cream-100"
                      >
                        <img
                          src={resolveImageUrl(imgUrl)}
                          alt={`${item.name} ${idx + 1}`}
                          className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          loading="lazy"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <aside className="lg:col-span-4">
              <div className="sticky top-28 space-y-4 rounded-2xl border border-earth-200 bg-cream-100/70 p-6">
                <h3 className="font-serif text-xl font-semibold text-forest-950">
                  Informasi Kegiatan
                </h3>

                <dl className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-earth-700" />
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wide text-earth-500">
                        Jadwal / Waktu Pelaksanaan
                      </dt>
                      <dd className="font-medium text-forest-950">
                        {item.schedule || 'Sesuai kalender kegiatan masyarakat'}
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-earth-700" />
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wide text-earth-500">
                        Lokasi Kegiatan
                      </dt>
                      <dd className="font-medium text-forest-950">
                        {item.location || 'Padukuhan Tritis, Ngargosari'}
                      </dd>
                    </div>
                  </div>
                </dl>

                {item.event_info && (
                  <div className="rounded-xl bg-white p-4 text-sm leading-relaxed text-earth-700 shadow-sm">
                    {item.event_info}
                  </div>
                )}
              </div>
            </aside>
          </div>
        </article>
      </div>

      <LightboxModal item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </div>
  );
}
