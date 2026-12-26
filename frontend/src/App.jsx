import { Navigate, Route, Routes } from 'react-router-dom';
import { PublicLayout } from './components/layout/PublicLayout';
import { AdminLayout } from './components/admin/AdminLayout';
import { ProtectedRoute } from './components/admin/ProtectedRoute';

// Public Pages
import { HomePage } from './pages/public/HomePage';
import { ProfilePage } from './pages/public/ProfilePage';
import { UmkmListPage } from './pages/public/UmkmListPage';
import { UmkmDetailPage } from './pages/public/UmkmDetailPage';
import { ProductDetailPage } from './pages/public/ProductDetailPage';
import { TourismListPage } from './pages/public/TourismListPage';
import { TourismDetailPage } from './pages/public/TourismDetailPage';
import { CultureListPage } from './pages/public/CultureListPage';
import { CultureDetailPage } from './pages/public/CultureDetailPage';
import { GalleryPage } from './pages/public/GalleryPage';
import { ContactPage } from './pages/public/ContactPage';

// Admin Pages
import { AdminLoginPage } from './pages/admin/AdminLoginPage';
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
import { AdminUmkmPage } from './pages/admin/AdminUmkmPage';
import { AdminProductsPage } from './pages/admin/AdminProductsPage';
import { AdminTourismPage } from './pages/admin/AdminTourismPage';
import { AdminCulturePage } from './pages/admin/AdminCulturePage';
import { AdminGalleryPage } from './pages/admin/AdminGalleryPage';
import { AdminProfilePage } from './pages/admin/AdminProfilePage';
import { AdminContactPage } from './pages/admin/AdminContactPage';
import { AdminMessagesPage } from './pages/admin/AdminMessagesPage';

export default function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/profil" element={<ProfilePage />} />
        <Route path="/umkm" element={<UmkmListPage />} />
        <Route path="/umkm/:id" element={<UmkmDetailPage />} />
        <Route path="/produk/:id" element={<ProductDetailPage />} />
        <Route path="/wisata" element={<TourismListPage />} />
        <Route path="/wisata/:id" element={<TourismDetailPage />} />
        <Route path="/budaya" element={<CultureListPage />} />
        <Route path="/budaya/:id" element={<CultureDetailPage />} />
        <Route path="/galeri" element={<GalleryPage />} />
        <Route path="/kontak" element={<ContactPage />} />
      </Route>

      {/* Admin Auth */}
      <Route path="/admin/login" element={<AdminLoginPage />} />

      {/* Admin Protected Routes */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<AdminDashboardPage />} />
        <Route path="umkm" element={<AdminUmkmPage />} />
        <Route path="produk" element={<AdminProductsPage />} />
        <Route path="wisata" element={<AdminTourismPage />} />
        <Route path="budaya" element={<AdminCulturePage />} />
        <Route path="galeri" element={<AdminGalleryPage />} />
        <Route path="profil" element={<AdminProfilePage />} />
        <Route path="kontak" element={<AdminContactPage />} />
        <Route path="pesan" element={<AdminMessagesPage />} />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
