import { useEffect, useState, useCallback } from 'react';
import { Camera } from 'lucide-react';
import { api, resolveImageUrl } from '../../services/api';
import { PageHeader } from '../../components/common/PageHeader';
import { SearchFilterBar } from '../../components/common/SearchFilterBar';
import {
  CardGridSkeleton,
  EmptyState,
  ErrorState,
  LightboxModal,
} from '../../components/common/StateViews';
import { GALLERY_CATEGORIES } from '../../utils/formatters';

export function GalleryPage() {
  const [items, setItems] = useState([]);
  const [category, setCategory] = useState('Semua');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [lightboxItem, setLightboxItem] = useState(null);

  const fetchGallery = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.getGallery({ category, search: search.trim() });
      setItems(res.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [category, search]);

  useEffect(() => {
    const timer = setTimeout(fetchGallery, 200);
    return () => clearTimeout(timer);
  }, [fetchGallery]);

  return (
    <div>
      <PageHeader
        eyebrow="Dokumentasi Visual"
        title="Galeri Jelajah Tritis"
        subtitle="Kumpulan potret suasana alam, karya UMKM, warisan budaya, dan kehidupan masyarakat Padukuhan Tritis."
        image="/images/hero-menoreh.jpg"
      />

      <section className="py-14 sm:py-16">
        <div className="container-page space-y-8">
          <SearchFilterBar
            searchValue={search}
            onSearchChange={setSearch}
            searchPlaceholder="Cari judul foto..."
            categories={GALLERY_CATEGORIES}
            activeCategory={category}
            onCategoryChange={setCategory}
          />

          {loading ? (
            <CardGridSkeleton count={6} />
          ) : error ? (
            <ErrorState message={error} onRetry={fetchGallery} />
          ) : items.length === 0 ? (
            <EmptyState
              icon={Camera}
              title="Foto belum tersedia"
              description="Belum ada dokumentasi visual pada kategori atau kata kunci pencarian tersebut."
              action={
                <button
                  type="button"
                  onClick={() => {
                    setCategory('Semua');
                    setSearch('');
                  }}
                  className="btn-secondary"
                >
                  Tampilkan Semua
                </button>
              }
            />
          ) : (
            <div className="masonry-columns">
              {items.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() =>
                    setLightboxItem({
                      image: resolveImageUrl(item.image_url),
                      title: item.title,
                      description: item.description,
                      category: item.category,
                    })
                  }
                  className="masonry-item group relative block w-full overflow-hidden rounded-2xl border border-earth-200/80 bg-white text-left shadow-card transition hover:-translate-y-0.5 hover:shadow-elevated"
                >
                  <img
                    src={resolveImageUrl(item.image_url)}
                    alt={item.title}
                    className={`w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                      idx % 3 === 1 ? 'aspect-[4/5]' : idx % 3 === 2 ? 'aspect-[16/10]' : 'aspect-[4/3]'
                    }`}
                    loading="lazy"
                  />
                  <div className="p-4">
                    <span className="badge-soft text-[11px]">{item.category}</span>
                    <h3 className="mt-2 font-serif text-base font-semibold text-forest-950">
                      {item.title}
                    </h3>
                    {item.description && (
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-earth-600">
                        {item.description}
                      </p>
                    )}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      <LightboxModal item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </div>
  );
}
