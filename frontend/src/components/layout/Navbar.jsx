import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, ShieldCheck, X } from 'lucide-react';
import { BrandMark } from '../common/BrandMark';

const NAV_ITEMS = [
  { label: 'Beranda', to: '/' },
  { label: 'Profil', to: '/profil' },
  { label: 'UMKM', to: '/umkm' },
  { label: 'Wisata', to: '/wisata' },
  { label: 'Budaya', to: '/budaya' },
  { label: 'Galeri', to: '/galeri' },
  { label: 'Kontak', to: '/kontak' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const solid = scrolled || !isHome || mobileOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid
          ? 'border-b border-earth-200/70 bg-cream-50/95 py-3 shadow-sm backdrop-blur-md'
          : 'bg-gradient-to-b from-forest-950/65 via-forest-950/25 to-transparent py-5'
      }`}
    >
      <div className="container-page flex items-center justify-between gap-4">
        <Link to="/" className="group flex items-center gap-3">
          <BrandMark className="h-10 w-10" variant={solid ? 'dark' : 'light'} />
          <div className="leading-tight">
            <span
              className={`block font-serif text-lg font-bold tracking-tight transition-colors ${
                solid ? 'text-forest-950' : 'text-cream-50'
              }`}
            >
              Jelajah Tritis
            </span>
            <span
              className={`block text-[11px] font-medium tracking-wide transition-colors ${
                solid ? 'text-earth-600' : 'text-cream-200/85'
              }`}
            >
              Ngargosari · Kulon Progo
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navigasi utama">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `rounded-full px-3.5 py-2 text-sm font-medium transition-all ${
                  solid
                    ? isActive
                      ? 'bg-forest-100 text-forest-900 font-semibold'
                      : 'text-earth-800 hover:bg-cream-200/80 hover:text-forest-900'
                    : isActive
                    ? 'bg-white/20 text-white font-semibold backdrop-blur-sm'
                    : 'text-cream-100/90 hover:bg-white/15 hover:text-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/admin"
            className={`hidden items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition sm:inline-flex ${
              solid
                ? 'border-forest-700/20 bg-white text-forest-800 hover:border-forest-700/50 hover:bg-forest-50'
                : 'border-cream-100/35 bg-white/10 text-cream-50 backdrop-blur-sm hover:bg-white/20'
            }`}
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            Admin
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-xl transition lg:hidden ${
              solid
                ? 'bg-cream-200/80 text-forest-950 hover:bg-forest-100'
                : 'bg-white/15 text-white backdrop-blur-sm hover:bg-white/25'
            }`}
            aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-earth-200/70 bg-cream-50 px-4 pb-5 pt-3 shadow-lg lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Navigasi seluler">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? 'bg-forest-700 text-cream-50'
                      : 'text-earth-900 hover:bg-cream-200/70'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/admin"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl border border-forest-700/25 bg-white px-4 py-2.5 text-sm font-semibold text-forest-800 hover:bg-forest-50"
            >
              <ShieldCheck className="h-4 w-4" />
              Dashboard Admin
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
