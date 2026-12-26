import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Clock, MapPin, Sparkles, Store } from 'lucide-react';
import { resolveImageUrl } from '../../services/api';

export function UmkmCard({ item }) {
  return (
    <Link
      to={`/umkm/${item.id}`}
      className="card-surface group flex flex-col overflow-hidden hover:-translate-y-1 hover:border-forest-300 hover:shadow-elevated"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-cream-200">
        <img
          src={resolveImageUrl(item.image_url)}
          alt={item.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          <span className="rounded-full bg-forest-800/90 px-3 py-1 text-xs font-semibold text-cream-50 backdrop-blur-sm">
            {item.category}
          </span>
          {item.is_featured && (
            <span className="inline-flex items-center gap-1 rounded-full bg-cream-100/95 px-2.5 py-1 text-xs font-semibold text-earth-900">
              <Sparkles className="h-3 w-3 text-earth-600" />
              Unggulan
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-serif text-xl font-semibold text-forest-950 transition-colors group-hover:text-forest-700">
          {item.name}
        </h3>
        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-earth-600">
          {item.short_description || item.description}
        </p>

        <div className="mt-4 flex items-center justify-between border-t border-earth-100 pt-4 text-xs text-earth-600">
          <span className="inline-flex items-center gap-1.5 truncate pr-2">
            <Store className="h-3.5 w-3.5 shrink-0 text-forest-700" />
            <span className="truncate">{item.owner_name}</span>
          </span>
          <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-forest-700 transition-transform group-hover:translate-x-0.5">
            Detail
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}

export function TourismCard({ item }) {
  return (
    <Link
      to={`/wisata/${item.id}`}
      className="card-surface group flex flex-col overflow-hidden hover:-translate-y-1 hover:border-forest-300 hover:shadow-elevated"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-cream-200">
        <img
          src={resolveImageUrl(item.image_url)}
          alt={item.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          <span className="rounded-full bg-forest-800/90 px-3 py-1 text-xs font-semibold text-cream-50 backdrop-blur-sm">
            {item.category}
          </span>
          {item.is_featured && (
            <span className="inline-flex items-center gap-1 rounded-full bg-cream-100/95 px-2.5 py-1 text-xs font-semibold text-earth-900">
              <Sparkles className="h-3 w-3 text-earth-600" />
              Rekomendasi
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-serif text-xl font-semibold text-forest-950 transition-colors group-hover:text-forest-700">
          {item.name}
        </h3>
        <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-earth-600">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-earth-500" />
          <span className="truncate">{item.location}</span>
        </p>
        <p className="mt-2.5 line-clamp-2 flex-1 text-sm leading-relaxed text-earth-600">
          {item.short_description || item.description}
        </p>

        <div className="mt-4 flex items-center justify-between border-t border-earth-100 pt-4 text-xs text-earth-600">
          <span className="inline-flex items-center gap-1.5 truncate pr-2">
            <Clock className="h-3.5 w-3.5 shrink-0 text-forest-700" />
            <span className="truncate">{item.opening_hours || 'Konfirmasi jadwal'}</span>
          </span>
          <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-forest-700 transition-transform group-hover:translate-x-0.5">
            Jelajahi
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}

export function CultureCard({ item }) {
  return (
    <Link
      to={`/budaya/${item.id}`}
      className="card-surface group flex flex-col overflow-hidden hover:-translate-y-1 hover:border-earth-300 hover:shadow-elevated"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-cream-200">
        <img
          src={resolveImageUrl(item.image_url)}
          alt={item.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute left-3 top-3">
          <span className="rounded-full bg-earth-800/90 px-3 py-1 text-xs font-semibold text-cream-50 backdrop-blur-sm">
            {item.category}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-serif text-xl font-semibold text-forest-950 transition-colors group-hover:text-earth-700">
          {item.name}
        </h3>
        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-earth-600">
          {item.short_description || item.description}
        </p>

        <div className="mt-4 flex items-center justify-between border-t border-earth-100 pt-4 text-xs text-earth-600">
          <span className="inline-flex items-center gap-1.5 truncate pr-2">
            <Calendar className="h-3.5 w-3.5 shrink-0 text-earth-600" />
            <span className="truncate">{item.schedule || 'Sesuai kalender kegiatan'}</span>
          </span>
          <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-earth-700 transition-transform group-hover:translate-x-0.5">
            Baca
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
