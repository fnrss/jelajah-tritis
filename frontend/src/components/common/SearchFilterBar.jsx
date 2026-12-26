import { Search, X } from 'lucide-react';

export function SearchFilterBar({
  searchValue,
  onSearchChange,
  searchPlaceholder = 'Cari berdasarkan nama...',
  categories = [],
  activeCategory,
  onCategoryChange,
  showSearch = true,
}) {
  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-earth-200/80 bg-white p-4 shadow-card lg:flex-row lg:items-center lg:justify-between">
      <div className="flex flex-wrap items-center gap-2">
        {categories.map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => onCategoryChange(cat)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                isActive
                  ? 'bg-forest-700 text-cream-50 shadow-sm'
                  : 'bg-cream-100 text-earth-800 hover:bg-forest-100 hover:text-forest-900'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {showSearch && (
        <div className="relative w-full lg:w-72 xl:w-80">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-earth-400" />
          <input
            type="text"
            value={searchValue}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={searchPlaceholder}
            className="input-field py-2.5 pl-10 pr-9"
            aria-label={searchPlaceholder}
          />
          {searchValue && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-earth-400 hover:bg-earth-100 hover:text-earth-800"
              aria-label="Hapus pencarian"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      )}
    </div>
  );
}
