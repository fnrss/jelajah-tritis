import { Link } from 'react-router-dom';
import { Clock, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { BrandMark } from '../common/BrandMark';
import { useSite } from '../../context/SiteContext';

export function Footer() {
  const { contact } = useSite();
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-forest-950 text-cream-100">
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-forest-800/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-earth-800/30 blur-3xl" />

      <div className="container-page relative z-10 py-14 sm:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-5">
            <Link to="/" className="inline-flex items-center gap-3">
              <BrandMark className="h-11 w-11" variant="light" />
              <div>
                <p className="font-serif text-xl font-bold text-cream-50">Jelajah Tritis</p>
                <p className="text-xs text-cream-200/75">
                  Pusat Informasi Digital Padukuhan Tritis
                </p>
              </div>
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-cream-200/80">
              Mengenal lebih dekat kekayaan alam perbukitan Menoreh, kreativitas UMKM masyarakat,
              dan warisan budaya Padukuhan Tritis, Kalurahan Ngargosari, Kapanewon Samigaluh,
              Kabupaten Kulon Progo, Daerah Istimewa Yogyakarta.
            </p>
          </div>

          {/* Menu */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-base font-semibold text-cream-50">Navigasi</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-cream-200/80">
              <li>
                <Link to="/" className="transition hover:text-white">
                  Beranda
                </Link>
              </li>
              <li>
                <Link to="/profil" className="transition hover:text-white">
                  Profil Padukuhan
                </Link>
              </li>
              <li>
                <Link to="/umkm" className="transition hover:text-white">
                  Katalog UMKM
                </Link>
              </li>
              <li>
                <Link to="/wisata" className="transition hover:text-white">
                  Destinasi Wisata
                </Link>
              </li>
              <li>
                <Link to="/budaya" className="transition hover:text-white">
                  Budaya & Tradisi
                </Link>
              </li>
              <li>
                <Link to="/galeri" className="transition hover:text-white">
                  Galeri Dokumentasi
                </Link>
              </li>
              <li>
                <Link to="/kontak" className="transition hover:text-white">
                  Kontak & Peta
                </Link>
              </li>
            </ul>
          </div>

          {/* Lokasi & Kontak */}
          <div className="lg:col-span-4">
            <h3 className="font-serif text-base font-semibold text-cream-50">Lokasi & Kontak</h3>
            <ul className="mt-4 space-y-3 text-sm text-cream-200/80">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cream-400" />
                <span className="leading-relaxed">{contact.address}</span>
              </li>
              {contact.phone && (
                <li className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-cream-400" />
                  <span>{contact.phone}</span>
                </li>
              )}
              {contact.email && (
                <li className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-cream-400" />
                  <a href={`mailto:${contact.email}`} className="transition hover:text-white">
                    {contact.email}
                  </a>
                </li>
              )}
              {contact.instagram && (
                <li className="flex items-center gap-3">
                  <Instagram className="h-4 w-4 shrink-0 text-cream-400" />
                  <span>{contact.instagram}</span>
                </li>
              )}
              {contact.hours && (
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-cream-400" />
                  <span>{contact.hours}</span>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-cream-200/65 sm:flex-row">
          <p>© {year} Jelajah Tritis · Padukuhan Tritis, Ngargosari, Samigaluh, Kulon Progo.</p>
          <p>
            Sebagian data awal merupakan contoh/placeholder dan dapat diperbarui melalui{' '}
            <Link to="/admin" className="underline decoration-cream-400/50 hover:text-cream-50">
              Dashboard Admin
            </Link>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
