import { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  Camera,
  ExternalLink,
  FileText,
  Landmark,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  Mountain,
  Package,
  Phone,
  Store,
  X,
} from 'lucide-react';
import { BrandMark } from '../common/BrandMark';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

const ADMIN_NAV = [
  { label: 'Ringkasan', to: '/admin', icon: LayoutDashboard, end: true },
  { label: 'Data UMKM', to: '/admin/umkm', icon: Store },
  { label: 'Produk UMKM', to: '/admin/produk', icon: Package },
  { label: 'Destinasi Wisata', to: '/admin/wisata', icon: Mountain },
  { label: 'Budaya & Tradisi', to: '/admin/budaya', icon: Landmark },
  { label: 'Galeri Foto', to: '/admin/galeri', icon: Camera },
  { label: 'Profil Desa', to: '/admin/profil', icon: FileText },
  { label: 'Informasi Kontak', to: '/admin/kontak', icon: Phone },
  { label: 'Pesan Masuk', to: '/admin/pesan', icon: Mail },
];

export function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { admin, logout } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    showToast('Anda telah keluar dari Dashboard Admin.', 'info');
    navigate('/admin/login');
  };

  const sidebarContent = (
    <div className="flex h-full flex-col bg-forest-950 text-cream-100">
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-5">
        <Link to="/admin" className="flex items-center gap-3">
          <BrandMark className="h-9 w-9" variant="light" />
          <div className="leading-tight">
            <p className="font-serif text-base font-bold text-cream-50">Jelajah Tritis</p>
            <p className="text-[11px] text-cream-200/70">Panel Admin</p>
          </div>
        </Link>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          className="rounded-lg p-1 text-cream-200 hover:bg-white/10 lg:hidden"
          aria-label="Tutup sidebar"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        {ADMIN_NAV.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                  isActive
                    ? 'bg-forest-700 text-white shadow-sm'
                    : 'text-cream-100/80 hover:bg-white/10 hover:text-white'
                }`
              }
            >
              <Icon className="h-4 w-4 shrink-0" />
              {item.label}
            </NavLink>
          );
        })}
      </nav>

      <div className="space-y-2 border-t border-white/10 p-4">
        <Link
          to="/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-cream-100 transition hover:bg-white/15"
        >
          Lihat Website
          <ExternalLink className="h-3.5 w-3.5" />
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-500/15 px-3 py-2 text-xs font-semibold text-red-200 transition hover:bg-red-500/25 hover:text-white"
        >
          <LogOut className="h-3.5 w-3.5" />
          Keluar
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-cream-50">
      {/* Desktop Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 lg:block">{sidebarContent}</aside>

      {/* Mobile Sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-forest-950/60 backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 w-64 max-w-[80vw]">{sidebarContent}</aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col lg:pl-64">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-earth-200/80 bg-white/95 px-4 backdrop-blur sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-xl border border-earth-200 p-2 text-earth-800 hover:bg-cream-100 lg:hidden"
              aria-label="Buka menu sidebar"
            >
              <Menu className="h-5 w-5" />
            </button>
            <h1 className="font-serif text-lg font-semibold text-forest-950 sm:text-xl">
              Dashboard Admin
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold text-forest-950">
                {admin?.name || 'Administrator'}
              </p>
              <p className="text-xs text-earth-500">{admin?.email}</p>
            </div>
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-forest-100 font-serif text-sm font-bold text-forest-900">
              {(admin?.name || 'A').charAt(0).toUpperCase()}
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
