import { useEffect, useState, useCallback } from 'react';
import { Info, Mountain, Sparkles } from 'lucide-react';
import { api } from '../../services/api';
import { PageHeader } from '../../components/common/PageHeader';
import { SearchFilterBar } from '../../components/common/SearchFilterBar';
import { TourismCard } from '../../components/common/Cards';
import { CardGridSkeleton, EmptyState, ErrorState } from '../../components/common/StateViews';
import { TOURISM_CATEGORIES } from '../../utils/formatters';

export function TourismListPage() {
  const [items, setItems] = useState([]);
  const [featured, setFeatured] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Semua');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchTourism = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [allRes, featRes] = await Promise.all([
        api.getTourismList({ search: search.trim(), category }),
        api.getTourismList({ featured: true }),
      ]);
      setItems(allRes.data || []);
      setFeatured(featRes.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [search, category]);

  useEffect(() => {
    const timer = setTimeout(fetchTourism, 200);
    return () => clearTimeout(timer);
  }, [fetchTourism]);

  const showFeaturedSection = !search && category === 'Semua' && featured.length > 0;

  return (
    <div>
      <PageHeader
        eyebrow="Eksplorasi Alam"
        title="Wisata Sekitar Tritis"
        subtitle="Menikmati panorama perbukitan Menoreh, suasana sejuk pedesaan, dan sudut alami yang menenangkan."
        image="/images/wisata-alam.jpg"
      />

      <section className="py-14 sm:py-16">
        <div className="container-page space-y-12">
          <div className="flex items-start gap-3 rounded-2xl border border-amber-300/70 bg-amber-50/80 px-4 py-3 text-sm text-amber-950">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
            <p>
              Informasi destinasi wisata di bawah ini merupakan <strong>placeholder/contoh</strong>{' '}
              dan belum mencakup data resmi terverifikasi. Nama lokasi, jam operasional, dan
              fasilitas dapat diperbarui langsung melalui Dashboard Admin.
            </p>
          </div>

          {showFeaturedSection && (
            <div>
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-earth-600" />
                <h2 className="font-serif text-2xl font-semibold text-forest-950">
                  Rekomendasi Wisata Unggulan
                </h2>
              </div>
              <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {featured.slice(0, 3).map((item) => (
                  <TourismCard key={`feat-${item.id}`} item={item} />
                ))}
              </div>
            </div>
          )}

          <div className="space-y-6">
            <h2 className="font-serif text-2xl font-semibold text-forest-950">
              Daftar Destinasi Wisata
            </h2>

            <SearchFilterBar
              searchValue={search}
              onSearchChange={setSearch}
              searchPlaceholder="Cari nama atau lokasi wisata..."
              categories={TOURISM_CATEGORIES}
              activeCategory={category}
              onCategoryChange={setCategory}
            />

            {loading ? (
              <CardGridSkeleton count={6} />
            ) : error ? (
              <ErrorState message={error} onRetry={fetchTourism} />
            ) : items.length === 0 ? (
              <EmptyState
                icon={Mountain}
                title="Destinasi wisata tidak ditemukan"
                description="Belum ada destinasi yang sesuai dengan pencarian atau filter kategori Anda."
                action={
                  <button
                    type="button"
                    onClick={() => {
                      setSearch('');
                      setCategory('Semua');
                    }}
                    className="btn-secondary"
                  >
                    Reset Filter
                  </button>
                }
              />
            ) : (
              <>
                <p className="text-sm text-earth-600">
                  Menampilkan <strong className="text-forest-950">{items.length}</strong> destinasi
                </p>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((item) => (
                    <TourismCard key={item.id} item={item} />
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
