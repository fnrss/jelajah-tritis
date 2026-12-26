import { useEffect, useState, useCallback } from 'react';
import { Store, Info } from 'lucide-react';
import { api } from '../../services/api';
import { PageHeader } from '../../components/common/PageHeader';
import { SearchFilterBar } from '../../components/common/SearchFilterBar';
import { UmkmCard } from '../../components/common/Cards';
import { CardGridSkeleton, EmptyState, ErrorState } from '../../components/common/StateViews';
import { UMKM_CATEGORIES } from '../../utils/formatters';

export function UmkmListPage() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Semua');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchUmkm = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.getUmkmList({ search: search.trim(), category });
      setItems(res.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [search, category]);

  useEffect(() => {
    const timer = setTimeout(fetchUmkm, 200);
    return () => clearTimeout(timer);
  }, [fetchUmkm]);

  return (
    <div>
      <PageHeader
        eyebrow="Katalog Ekonomi Lokal"
        title="UMKM Padukuhan Tritis"
        subtitle="Dukung karya, kuliner olahan, kerajinan anyaman, dan hasil bumi yang dihasilkan masyarakat setempat."
        image="/images/umkm-kuliner.jpg"
      />

      <section className="py-14 sm:py-16">
        <div className="container-page space-y-8">
          <div className="flex items-start gap-3 rounded-2xl border border-amber-300/70 bg-amber-50/80 px-4 py-3 text-sm text-amber-950">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
            <p>
              Daftar UMKM di bawah ini merupakan <strong>data contoh awal</strong> untuk keperluan
              tampilan sistem. Pengelola dapat mengganti dan menambah data asli warga melalui
              Dashboard Admin.
            </p>
          </div>

          <SearchFilterBar
            searchValue={search}
            onSearchChange={setSearch}
            searchPlaceholder="Cari nama UMKM..."
            categories={UMKM_CATEGORIES}
            activeCategory={category}
            onCategoryChange={setCategory}
          />

          {loading ? (
            <CardGridSkeleton count={6} />
          ) : error ? (
            <ErrorState message={error} onRetry={fetchUmkm} />
          ) : items.length === 0 ? (
            <EmptyState
              icon={Store}
              title="UMKM tidak ditemukan"
              description="Belum ada data UMKM yang sesuai dengan pencarian atau filter kategori Anda."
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
                Menampilkan <strong className="text-forest-950">{items.length}</strong> data UMKM
              </p>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((item) => (
                  <UmkmCard key={item.id} item={item} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
