import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDown,
  ArrowRight,
  Compass,
  Landmark,
  MapPin,
  Mountain,
  Store,
  Sparkles,
  Camera,
} from 'lucide-react';
import { api, resolveImageUrl } from '../../services/api';
import { UmkmCard, TourismCard, CultureCard } from '../../components/common/Cards';
import { CardGridSkeleton, ErrorState, LightboxModal } from '../../components/common/StateViews';

const CATEGORIES = [
  {
    title: 'UMKM Lokal',
    subtitle: 'Karya & Produk Masyarakat',
    description:
      'Jelajahi usaha kuliner olahan, kerajinan anyaman, dan hasil bumi yang dirintis oleh warga setempat.',
    to: '/umkm',
    image: '/images/umkm-kuliner.jpg',
    icon: Store,
    badge: 'Ekonomi Desa',
  },
  {
    title: 'Destinasi Wisata',
    subtitle: 'Alam Perbukitan Menoreh',
    description:
      'Temukan panorama hijau perbukitan, aliran air jernih, dan sudut tenang untuk beristirahat dari rutinitas.',
    to: '/wisata',
    image: '/images/wisata-alam.jpg',
    icon: Mountain,
    badge: 'Wisata Alam',
  },
  {
    title: 'Budaya & Tradisi',
    subtitle: 'Warisan Leluhur Yogyakarta',
    description:
      'Kenali kesenian tradisional, adat istiadat, dan semangat gotong royong yang hidup di tengah masyarakat.',
    to: '/budaya',
    image: '/images/budaya-seni.jpg',
    icon: Landmark,
    badge: 'Warisan Budaya',
  },
];

export function HomePage() {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [lightboxItem, setLightboxItem] = useState(null);

  const loadSummary = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.getSummary();
      setSummary(res.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSummary();
  }, []);

  const scrollToPotensi = () => {
    const el = document.getElementById('potensi-desa');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-cream-50">
      {/* Hero Section */}
      <section className="relative flex min-h-[92vh] items-center overflow-hidden bg-forest-950">
        <img
          src="/images/hero-menoreh.jpg"
          alt="Hamparan hijau Perbukitan Menoreh di sekitar Padukuhan Tritis pada pagi hari"
          className="absolute inset-0 h-full w-full scale-[1.02] object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-forest-950/60 via-forest-950/45 to-forest-950/80"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-forest-950/75 via-forest-950/35 to-transparent"
          aria-hidden="true"
        />

        <div className="container-page relative z-10 py-28 sm:py-36">
          <div className="max-w-2xl">
            <div className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-cream-100/30 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-cream-100 backdrop-blur-sm">
              <MapPin className="h-3.5 w-3.5 text-cream-300" />
              Padukuhan Tritis · Ngargosari · Samigaluh · Kulon Progo
            </div>

            <h1 className="animate-fade-up animate-delay-100 mt-6 font-serif text-4xl font-semibold leading-[1.15] text-cream-50 sm:text-5xl lg:text-6xl">
              Jelajahi Keindahan dan Potensi Tritis
            </h1>

            <p className="animate-fade-up animate-delay-200 mt-5 max-w-xl text-base leading-relaxed text-cream-100/90 sm:text-lg">
              Mengenal kekayaan alam, kreativitas UMKM, dan warisan budaya masyarakat Ngargosari.
            </p>

            <div className="animate-fade-up animate-delay-300 mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={scrollToPotensi}
                className="inline-flex items-center gap-2.5 rounded-full bg-cream-100 px-7 py-3.5 text-sm font-bold text-forest-950 shadow-elevated transition-all duration-200 hover:-translate-y-0.5 hover:bg-white"
              >
                Jelajahi Sekarang
                <ArrowDown className="h-4 w-4" />
              </button>
              <Link
                to="/profil"
                className="inline-flex items-center gap-2 rounded-full border border-cream-100/40 bg-white/10 px-6 py-3.5 text-sm font-semibold text-cream-50 backdrop-blur-sm transition hover:bg-white/20"
              >
                Profil Padukuhan
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-cream-100/70 sm:flex">
          <span className="text-[11px] font-medium uppercase tracking-[0.2em]">Gulir ke bawah</span>
          <div className="h-7 w-[1px] bg-gradient-to-b from-cream-100/70 to-transparent" />
        </div>
      </section>

      {/* Pengenalan Singkat */}
      <section className="relative overflow-hidden py-20 sm:py-28">
        <div className="container-page">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="relative lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-earth-200/80 shadow-elevated">
                <img
                  src="/images/profil-landscape.jpg"
                  alt="Jalan pedesaan dikelilingi pepohonan rindang di wilayah perbukitan Kulon Progo"
                  className="aspect-[16/11] w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="absolute -bottom-6 -right-3 hidden max-w-[260px] rounded-2xl border border-earth-200 bg-white p-4 shadow-elevated sm:block lg:-right-6">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-forest-700">
                  Lokasi Wilayah
                </p>
                <p className="mt-1 font-serif text-base font-semibold text-forest-950">
                  Perbukitan Menoreh
                </p>
                <p className="mt-1 text-xs leading-relaxed text-earth-600">
                  Kapanewon Samigaluh, Kabupaten Kulon Progo, D.I. Yogyakarta.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <span className="section-eyebrow">
                <Compass className="h-3.5 w-3.5" />
                Mengenal Tritis
              </span>
              <h2 className="mt-3 font-serif text-3xl font-semibold leading-snug text-forest-950 sm:text-4xl">
                Ketenteraman Alam, Kearifan Lokal, dan Semangat Warga
              </h2>
              <p className="mt-5 text-base leading-relaxed text-earth-700">
                Padukuhan Tritis merupakan bagian dari Kalurahan Ngargosari, Kapanewon Samigaluh,
                Kabupaten Kulon Progo, Daerah Istimewa Yogyakarta. Dikelilingi nuansa sejuk
                perbukitan dan hamparan tanaman perkebunan, masyarakat setempat menjaga harmoni
                antara kehidupan pedesaan, produktivitas usaha lokal, dan tradisi yang diwariskan.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-earth-600">
                Portal <strong>Jelajah Tritis</strong> hadir sebagai pusat informasi digital untuk
                memperkenalkan potensi lokal secara terstruktur dan mudah diakses oleh masyarakat
                maupun wisatawan.
              </p>

              <div className="mt-8 grid grid-cols-3 gap-4 border-y border-earth-200/80 py-5">
                <div>
                  <p className="font-serif text-2xl font-bold text-forest-800 sm:text-3xl">
                    {summary?.counts?.umkm ?? '—'}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-earth-600">Data Contoh UMKM</p>
                </div>
                <div>
                  <p className="font-serif text-2xl font-bold text-forest-800 sm:text-3xl">
                    {summary?.counts?.tourism ?? '—'}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-earth-600">Destinasi Contoh</p>
                </div>
                <div>
                  <p className="font-serif text-2xl font-bold text-forest-800 sm:text-3xl">
                    {summary?.counts?.culture ?? '—'}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-earth-600">Budaya & Tradisi</p>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Link to="/profil" className="btn-primary">
                  Baca Profil Lengkap
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <span className="badge-placeholder">Data awal bersifat contoh & dapat diedit</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tiga Kategori Unggulan */}
      <section
        id="potensi-desa"
        className="bg-nature-pattern relative border-y border-earth-200/60 bg-cream-100/70 py-20 sm:py-28"
      >
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <span className="section-eyebrow">
              <Sparkles className="h-3.5 w-3.5" />
              Tiga Pilar Potensi
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-forest-950 sm:text-4xl">
              Potensi Utama Padukuhan Tritis
            </h2>
            <p className="mt-3 text-base text-earth-600">
              Temukan tiga kategori unggulan yang mencerminkan kehidupan, kreativitas, dan kekayaan
              alam masyarakat Ngargosari.
            </p>
          </div>

          <div className="mt-12 grid gap-7 md:grid-cols-3">
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              return (
                <Link
                  key={cat.title}
                  to={cat.to}
                  className="group relative flex flex-col overflow-hidden rounded-3xl border border-earth-200/80 bg-white shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-elevated"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={cat.image}
                      alt={cat.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest-950/70 via-forest-950/15 to-transparent" />
                    <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-cream-50/95 px-3 py-1 text-xs font-semibold text-forest-900">
                      <Icon className="h-3.5 w-3.5 text-forest-700" />
                      {cat.badge}
                    </span>
                    <div className="absolute bottom-4 left-4 right-4 text-cream-50">
                      <p className="text-xs font-medium text-cream-200/90">{cat.subtitle}</p>
                      <h3 className="mt-0.5 font-serif text-2xl font-semibold">{cat.title}</h3>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="flex-1 text-sm leading-relaxed text-earth-600">
                      {cat.description}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-forest-700 transition-transform group-hover:translate-x-1">
                      Lihat Selengkapnya
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Rekomendasi Potensi Lokal */}
      <section className="py-20 sm:py-28">
        <div className="container-page space-y-20">
          {loading ? (
            <div>
              <div className="mb-8 h-8 w-64 animate-pulse rounded-lg bg-earth-100" />
              <CardGridSkeleton count={3} />
            </div>
          ) : error ? (
            <ErrorState message={error} onRetry={loadSummary} />
          ) : (
            <>
              {/* Rekomendasi UMKM */}
              <div>
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                  <div>
                    <span className="section-eyebrow">
                      <Store className="h-3.5 w-3.5" />
                      Rekomendasi UMKM
                    </span>
                    <h2 className="mt-2 font-serif text-3xl font-semibold text-forest-950">
                      Karya & Olahan Warga
                    </h2>
                  </div>
                  <Link
                    to="/umkm"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest-700 hover:text-forest-900"
                  >
                    Semua UMKM
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
                <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {(summary?.featured_umkm || []).slice(0, 3).map((item) => (
                    <UmkmCard key={item.id} item={item} />
                  ))}
                </div>
              </div>

              {/* Rekomendasi Wisata */}
              <div>
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                  <div>
                    <span className="section-eyebrow">
                      <Mountain className="h-3.5 w-3.5" />
                      Rekomendasi Wisata
                    </span>
                    <h2 className="mt-2 font-serif text-3xl font-semibold text-forest-950">
                      Sudut Menarik di Sekitar Tritis
                    </h2>
                  </div>
                  <Link
                    to="/wisata"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest-700 hover:text-forest-900"
                  >
                    Semua Destinasi
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
                <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {(summary?.featured_tourism || []).slice(0, 3).map((item) => (
                    <TourismCard key={item.id} item={item} />
                  ))}
                </div>
              </div>

              {/* Sorotan Budaya */}
              {(summary?.featured_culture || []).length > 0 && (
                <div>
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                    <div>
                      <span className="section-eyebrow text-earth-700">
                        <Landmark className="h-3.5 w-3.5" />
                        Sorotan Budaya
                      </span>
                      <h2 className="mt-2 font-serif text-3xl font-semibold text-forest-950">
                        Kesenian & Tradisi Masyarakat
                      </h2>
                    </div>
                    <Link
                      to="/budaya"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-earth-700 hover:text-earth-900"
                    >
                      Semua Budaya
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                  <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {summary.featured_culture.slice(0, 3).map((item) => (
                      <CultureCard key={item.id} item={item} />
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Galeri Foto Preview */}
      <section className="border-t border-earth-200/70 bg-cream-100/80 py-20 sm:py-24">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="section-eyebrow">
                <Camera className="h-3.5 w-3.5" />
                Dokumentasi Visual
              </span>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-forest-950">
                Galeri Jelajah Tritis
              </h2>
              <p className="mt-2 max-w-xl text-sm text-earth-600">
                Potret suasana perbukitan, produk kerajinan, kuliner lokal, dan nuansa budaya di
                sekitar Padukuhan Tritis.
              </p>
            </div>
            <Link to="/galeri" className="btn-secondary">
              Lihat Semua Foto
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
            {(summary?.gallery_preview || []).slice(0, 6).map((photo, index) => (
              <button
                key={photo.id}
                type="button"
                onClick={() =>
                  setLightboxItem({
                    image: resolveImageUrl(photo.image_url),
                    title: photo.title,
                    description: photo.description,
                    category: photo.category,
                  })
                }
                className={`group relative overflow-hidden rounded-2xl border border-earth-200/70 bg-white text-left shadow-card ${
                  index === 0 || index === 3 ? 'md:col-span-2 md:aspect-[16/9]' : 'aspect-[4/3]'
                }`}
              >
                <img
                  src={resolveImageUrl(photo.image_url)}
                  alt={photo.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950/75 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="absolute bottom-3 left-3 right-3 translate-y-2 text-cream-50 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-cream-200">
                    {photo.category}
                  </span>
                  <p className="truncate font-serif text-sm font-semibold">{photo.title}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-[2rem] bg-forest-900 px-8 py-14 text-center shadow-elevated sm:px-14 sm:py-16">
            <img
              src="/images/hero-menoreh.jpg"
              alt=""
              className="absolute inset-0 h-full w-full object-cover opacity-20"
              aria-hidden="true"
            />
            <div className="relative z-10 mx-auto max-w-2xl">
              <h2 className="font-serif text-3xl font-semibold text-cream-50 sm:text-4xl">
                Ingin Mengenal atau Berkunjung ke Tritis?
              </h2>
              <p className="mt-4 text-base text-cream-100/85">
                Hubungi pengelola website untuk informasi lebih lanjut mengenai kunjungan, produk
                UMKM lokal, atau agenda kegiatan masyarakat.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Link
                  to="/kontak"
                  className="inline-flex items-center gap-2 rounded-full bg-cream-100 px-7 py-3.5 text-sm font-bold text-forest-950 transition hover:bg-white"
                >
                  Hubungi Kami
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/wisata"
                  className="inline-flex items-center gap-2 rounded-full border border-cream-100/40 bg-white/10 px-6 py-3.5 text-sm font-semibold text-cream-50 backdrop-blur-sm transition hover:bg-white/20"
                >
                  Jelajahi Wisata
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <LightboxModal item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </div>
  );
}
