import { useEffect, useState } from 'react';
import { BookOpen, Info, Leaf, MapPin, Mountain, Users } from 'lucide-react';
import { api, resolveImageUrl } from '../../services/api';
import { PageHeader } from '../../components/common/PageHeader';
import { ErrorState, LightboxModal, LoadingSpinner } from '../../components/common/StateViews';

export function ProfilePage() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [lightboxItem, setLightboxItem] = useState(null);

  const loadProfile = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.getProfile();
      setProfile(res.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProfile();
  }, []);

  return (
    <div>
      <PageHeader
        eyebrow="Profil Wilayah"
        title="Padukuhan Tritis"
        subtitle="Kalurahan Ngargosari, Kapanewon Samigaluh, Kabupaten Kulon Progo, Daerah Istimewa Yogyakarta."
        image="/images/profil-landscape.jpg"
      />

      <section className="py-16 sm:py-20">
        <div className="container-page">
          {loading ? (
            <LoadingSpinner label="Memuat profil Padukuhan Tritis..." />
          ) : error ? (
            <ErrorState message={error} onRetry={loadProfile} />
          ) : (
            <div className="space-y-16">
              {/* Catatan kejujuran data */}
              <div className="flex items-start gap-3 rounded-2xl border border-amber-300/70 bg-amber-50/90 p-4 text-sm text-amber-950">
                <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
                <div>
                  <p className="font-semibold">Catatan Informasi Profil</p>
                  <p className="mt-1 text-amber-900/90">
                    Bagian bertanda placeholder disiapkan agar dapat dilengkapi oleh pengelola desa
                    dengan data resmi yang terverifikasi melalui Dashboard Admin (menu Profil Desa).
                  </p>
                </div>
              </div>

              {/* Hero Intro Card */}
              <div className="grid items-center gap-10 lg:grid-cols-12">
                <div className="lg:col-span-6">
                  <div className="overflow-hidden rounded-3xl border border-earth-200 shadow-elevated">
                    <img
                      src={resolveImageUrl(profile?.hero_image_url || '/images/profil-landscape.jpg')}
                      alt="Dokumentasi wilayah Padukuhan Tritis"
                      className="aspect-[16/11] w-full object-cover"
                    />
                  </div>
                </div>
                <div className="lg:col-span-6">
                  <span className="section-eyebrow">
                    <BookOpen className="h-3.5 w-3.5" />
                    Sejarah Singkat
                  </span>
                  <h2 className="mt-3 font-serif text-3xl font-semibold text-forest-950">
                    {profile?.title || 'Mengenal Sejarah & Asal-Usul Tritis'}
                  </h2>
                  <div className="mt-4 space-y-4 whitespace-pre-line text-base leading-relaxed text-earth-700">
                    {profile?.history}
                  </div>
                </div>
              </div>

              {/* Info Wilayah Cards */}
              <div className="grid gap-6 md:grid-cols-3">
                <div className="card-surface p-6 sm:p-7">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-forest-100 text-forest-800">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-serif text-xl font-semibold text-forest-950">
                    Letak Geografis & Wilayah
                  </h3>
                  <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-earth-700">
                    {profile?.geography}
                  </p>
                </div>

                <div className="card-surface p-6 sm:p-7">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cream-200 text-earth-800">
                    <Users className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-serif text-xl font-semibold text-forest-950">
                    Kehidupan Masyarakat
                  </h3>
                  <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-earth-700">
                    {profile?.community_life}
                  </p>
                </div>

                <div className="card-surface p-6 sm:p-7">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-forest-100 text-forest-800">
                    <Leaf className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-serif text-xl font-semibold text-forest-950">
                    Potensi Alam & Sosial
                  </h3>
                  <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-earth-700">
                    {profile?.potential_summary}
                  </p>
                </div>
              </div>

              {/* Ringkasan Administratif (Placeholder Jelas) */}
              <div className="rounded-3xl border border-earth-200/80 bg-cream-100/80 p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="section-eyebrow">
                      <Mountain className="h-3.5 w-3.5" />
                      Identitas Wilayah
                    </span>
                    <h3 className="mt-2 font-serif text-2xl font-semibold text-forest-950">
                      Informasi Administratif & Geografis
                    </h3>
                  </div>
                  <span className="badge-placeholder">Dapat diperbarui admin</span>
                </div>

                <dl className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <div className="rounded-2xl bg-white p-4 shadow-sm">
                    <dt className="text-xs font-semibold uppercase tracking-wide text-earth-500">
                      Padukuhan
                    </dt>
                    <dd className="mt-1 font-serif text-lg font-semibold text-forest-950">Tritis</dd>
                  </div>
                  <div className="rounded-2xl bg-white p-4 shadow-sm">
                    <dt className="text-xs font-semibold uppercase tracking-wide text-earth-500">
                      Kalurahan
                    </dt>
                    <dd className="mt-1 font-serif text-lg font-semibold text-forest-950">
                      Ngargosari
                    </dd>
                  </div>
                  <div className="rounded-2xl bg-white p-4 shadow-sm">
                    <dt className="text-xs font-semibold uppercase tracking-wide text-earth-500">
                      Kapanewon
                    </dt>
                    <dd className="mt-1 font-serif text-lg font-semibold text-forest-950">
                      Samigaluh
                    </dd>
                  </div>
                  <div className="rounded-2xl bg-white p-4 shadow-sm">
                    <dt className="text-xs font-semibold uppercase tracking-wide text-earth-500">
                      Kabupaten / Provinsi
                    </dt>
                    <dd className="mt-1 font-serif text-lg font-semibold text-forest-950">
                      Kulon Progo, D.I. Yogyakarta
                    </dd>
                  </div>
                </dl>

                {profile?.administrative_notes && (
                  <p className="mt-5 text-sm leading-relaxed text-earth-700">
                    {profile.administrative_notes}
                  </p>
                )}
              </div>

              {/* Dokumentasi Wilayah */}
              {Array.isArray(profile?.documentation_images) &&
                profile.documentation_images.length > 0 && (
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-forest-950 sm:text-3xl">
                      Dokumentasi Wilayah
                    </h3>
                    <p className="mt-2 text-sm text-earth-600">
                      Klik foto untuk melihat tampilan penuh.
                    </p>
                    <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                      {profile.documentation_images.map((doc, idx) => {
                        const url = typeof doc === 'string' ? doc : doc.url;
                        const caption =
                          typeof doc === 'string'
                            ? `Dokumentasi Wilayah Tritis ${idx + 1}`
                            : doc.caption;
                        return (
                          <button
                            key={`${url}-${idx}`}
                            type="button"
                            onClick={() =>
                              setLightboxItem({
                                image: resolveImageUrl(url),
                                title: caption,
                                category: 'Dokumentasi Wilayah',
                              })
                            }
                            className="group overflow-hidden rounded-2xl border border-earth-200/80 bg-white text-left shadow-card transition hover:-translate-y-1 hover:shadow-elevated"
                          >
                            <div className="aspect-[4/3] overflow-hidden">
                              <img
                                src={resolveImageUrl(url)}
                                alt={caption}
                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                loading="lazy"
                              />
                            </div>
                            <p className="px-4 py-3 text-sm font-medium text-earth-800">
                              {caption}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
            </div>
          )}
        </div>
      </section>

      <LightboxModal item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </div>
  );
}
