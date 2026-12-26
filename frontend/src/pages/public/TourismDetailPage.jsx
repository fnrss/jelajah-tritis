import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  Navigation,
  Sparkles,
  Ticket,
} from 'lucide-react';
import { api, resolveImageUrl } from '../../services/api';
import { ErrorState, LightboxModal, LoadingSpinner } from '../../components/common/StateViews';

export function TourismDetailPage() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [lightboxItem, setLightboxItem] = useState(null);

  const loadDetail = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.getTourismById(id);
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
        <LoadingSpinner label="Memuat informasi destinasi wisata..." />
      </div>
    );
  }

  if (error || !item) {
    return (
      <div className="container-page pt-32 pb-20">
        <ErrorState message={error || 'Destinasi wisata tidak ditemukan.'} onRetry={loadDetail} />
        <div className="mt-6 text-center">
          <Link to="/wisata" className="btn-secondary">
            <ArrowLeft className="h-4 w-4" />
            Kembali ke Daftar Wisata
          </Link>
        </div>
      </div>
    );
  }

  const facilities = Array.isArray(item.facilities)
    ? item.facilities
    : typeof item.facilities === 'string' && item.facilities.trim()
    ? item.facilities.split(',').map((s) => s.trim()).filter(Boolean)
    : [];

  const galleryImages = Array.isArray(item.gallery_images) ? item.gallery_images : [];

  const mapsUrl =
    item.maps_url ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      `${item.location || item.name}, Dusun Tritis, Ngargosari, Samigaluh, Kulon Progo, Yogyakarta`
    )}`;

  return (
    <div className="pt-24 pb-20 sm:pt-28">
      <div className="container-page">
        <Link
          to="/wisata"
          className="inline-flex items-center gap-2 text-sm font-semibold text-forest-700 transition hover:text-forest-950"
        >
          <ArrowLeft className="h-4 w-4" />
          Kembali ke Daftar Wisata
        </Link>

        <div className="mt-6 overflow-hidden rounded-3xl border border-earth-200/80 bg-white shadow-card">
          <div className="relative h-[320px] sm:h-[420px] lg:h-[480px]">
            <img
              src={resolveImageUrl(item.image_url)}
              alt={item.name}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-forest-950/25 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-cream-50 sm:bottom-8 sm:left-8">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-forest-700/90 px-3 py-1 text-xs font-semibold">
                  {item.category}
                </span>
                {item.is_featured && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-cream-100 px-3 py-1 text-xs font-semibold text-forest-950">
                    <Sparkles className="h-3 w-3 text-earth-600" />
                    Rekomendasi
                  </span>
                )}
                {item.is_placeholder && (
                  <span className="rounded-full border border-amber-300 bg-amber-100/95 px-3 py-1 text-xs font-semibold text-amber-950">
                    Contoh Data — Perlu Verifikasi
                  </span>
                )}
              </div>
              <h1 className="mt-3 font-serif text-3xl font-semibold sm:text-4xl lg:text-5xl">
                {item.name}
              </h1>
              <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-cream-100/90">
                <MapPin className="h-4 w-4 text-cream-300" />
                {item.location}
              </p>
            </div>
          </div>

          <div className="grid gap-10 p-6 sm:p-8 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-8">
              <div>
                <h2 className="font-serif text-2xl font-semibold text-forest-950">
                  Deskripsi Destinasi
                </h2>
                <p className="mt-3 whitespace-pre-line text-base leading-relaxed text-earth-700">
                  {item.description}
                </p>
              </div>

              {item.attractions && (
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-forest-950">
                    Daya Tarik Utama
                  </h2>
                  <p className="mt-3 whitespace-pre-line text-base leading-relaxed text-earth-700">
                    {item.attractions}
                  </p>
                </div>
              )}

              {facilities.length > 0 && (
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-forest-950">Fasilitas</h2>
                  <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                    {facilities.map((fac, idx) => (
                      <li
                        key={idx}
                        className="flex items-center gap-2.5 rounded-xl bg-cream-100/80 px-4 py-3 text-sm font-medium text-forest-950"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-forest-700" />
                        {fac}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {galleryImages.length > 0 && (
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-forest-950">
                    Galeri Foto Destinasi
                  </h2>
                  <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
                    {galleryImages.map((imgUrl, idx) => (
                      <button
                        key={`${imgUrl}-${idx}`}
                        type="button"
                        onClick={() =>
                          setLightboxItem({
                            image: resolveImageUrl(imgUrl),
                            title: `${item.name} — Foto ${idx + 1}`,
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
              <div className="sticky top-28 space-y-5 rounded-2xl border border-earth-200 bg-cream-100/70 p-6">
                <h3 className="font-serif text-xl font-semibold text-forest-950">
                  Informasi Kunjungan
                </h3>

                <dl className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-forest-700" />
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wide text-earth-500">
                        Lokasi
                      </dt>
                      <dd className="font-medium text-forest-950">{item.location}</dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-forest-700" />
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wide text-earth-500">
                        Jam Operasional
                      </dt>
                      <dd className="font-medium text-forest-950">
                        {item.opening_hours || 'Belum tersedia — silakan konfirmasi pengelola'}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Ticket className="mt-0.5 h-4 w-4 shrink-0 text-forest-700" />
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wide text-earth-500">
                        Informasi Tiket
                      </dt>
                      <dd className="font-medium text-forest-950">
                        {item.ticket_info || 'Belum tercantum (konfirmasi di lokasi)'}
                      </dd>
                    </div>
                  </div>
                </dl>

                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full"
                >
                  <Navigation className="h-4 w-4" />
                  Petunjuk Arah Google Maps
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </aside>
          </div>
        </div>
      </div>

      <LightboxModal item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </div>
  );
}
