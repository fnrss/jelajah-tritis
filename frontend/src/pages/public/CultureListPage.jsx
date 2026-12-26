import { useEffect, useState, useCallback } from 'react';
import { Info, Landmark } from 'lucide-react';
import { api } from '../../services/api';
import { PageHeader } from '../../components/common/PageHeader';
import { SearchFilterBar } from '../../components/common/SearchFilterBar';
import { CultureCard } from '../../components/common/Cards';
import { CardGridSkeleton, EmptyState, ErrorState } from '../../components/common/StateViews';
import { CULTURE_CATEGORIES } from '../../utils/formatters';

export function CultureListPage() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Semua');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchCulture = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.getCultureList({ search: search.trim(), category });
      setItems(res.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [search, category]);

  useEffect(() => {
    const timer = setTimeout(fetchCulture, 200);
    return () => clearTimeout(timer);
  }, [fetchCulture]);

  return (
    <div>
      <PageHeader
        eyebrow="Warisan Leluhur"
        title="Budaya & Tradisi Tritis"
        subtitle="Mengenal ragam kesenian tradisional, adat istiadat, dan kegiatan kebudayaan masyarakat Padukuhan Tritis."
        image="/images/budaya-seni.jpg"
      />

      <section className="py-14 sm:py-16">
        <div className="container-page space-y-8">
          <div className="flex items-start gap-3 rounded-2xl border border-amber-300/70 bg-amber-50/80 px-4 py-3 text-sm text-amber-950">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
            <p>
              Sebagian uraian tradisi dan agenda kebudayaan di bawah merupakan{' '}
              <strong>contoh/placeholder</strong> untuk dilengkapi dengan sejarah dan jadwal resmi
              yang telah diverifikasi tokoh masyarakat setempat melalui Dashboard Admin.
            </p>
          </div>

          <SearchFilterBar
            searchValue={search}
            onSearchChange={setSearch}
            searchPlaceholder="Cari kesenian atau tradisi..."
            categories={CULTURE_CATEGORIES}
            activeCategory={category}
            onCategoryChange={setCategory}
          />

          {loading ? (
            <CardGridSkeleton count={6} />
          ) : error ? (
            <ErrorState message={error} onRetry={fetchCulture} />
          ) : items.length === 0 ? (
            <EmptyState
              icon={Landmark}
              title="Data budaya tidak ditemukan"
              description="Belum ada data kesenian atau tradisi yang sesuai dengan pencarian atau filter Anda."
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
                Menampilkan <strong className="text-forest-950">{items.length}</strong> dokumentasi
                budaya
              </p>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((item) => (
                  <CultureCard key={item.id} item={item} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
