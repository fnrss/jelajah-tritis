import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Eye, EyeOff, Loader2, ShieldCheck } from 'lucide-react';
import { BrandMark } from '../../components/common/BrandMark';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

export function AdminLoginPage() {
  const { login, isAuthenticated } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from?.pathname || '/admin';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (isAuthenticated) {
    return <Navigate to="/admin" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password.trim()) {
      setError('Email dan kata sandi wajib diisi.');
      return;
    }

    setSubmitting(true);
    try {
      await login(email.trim(), password);
      showToast('Selamat datang di Dashboard Admin Jelajah Tritis!');
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(err.message || 'Email atau kata sandi tidak sesuai.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-forest-950 px-4 py-12">
      <img
        src="/images/hero-menoreh.jpg"
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-25"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-forest-950/90 via-forest-950/75 to-earth-950/85" />

      <div className="relative z-10 w-full max-w-md">
        <Link
          to="/"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-cream-100/85 transition hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Kembali ke Jelajah Tritis
        </Link>

        <div className="rounded-3xl border border-cream-200/20 bg-white/95 p-7 shadow-2xl backdrop-blur-md sm:p-9">
          <div className="flex items-center gap-3">
            <BrandMark className="h-11 w-11" />
            <div>
              <h1 className="font-serif text-2xl font-bold text-forest-950">Login Admin</h1>
              <p className="text-xs text-earth-600">Portal Pengelolaan Jelajah Tritis</p>
            </div>
          </div>

          {error && (
            <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
            <div>
              <label htmlFor="admin-email" className="label-field">
                Email Admin
              </label>
              <input
                id="admin-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@jelajahtritis.id"
                className="input-field"
              />
            </div>

            <div>
              <label htmlFor="admin-password" className="label-field">
                Kata Sandi
              </label>
              <div className="relative">
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan kata sandi"
                  className="input-field pr-11"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((p) => !p)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-earth-400 hover:text-earth-700"
                  aria-label={showPassword ? 'Sembunyikan sandi' : 'Lihat sandi'}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <button type="submit" disabled={submitting} className="btn-primary w-full py-3">
              {submitting ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <ShieldCheck className="h-4 w-4" />
              )}
              {submitting ? 'Memverifikasi...' : 'Masuk ke Dashboard'}
            </button>
          </form>

          <div className="mt-6 rounded-2xl border border-earth-200 bg-cream-100/80 p-3.5 text-xs text-earth-700">
            <p className="font-semibold text-forest-950">Akun Demo Lokal (bawaan):</p>
            <p className="mt-1">
              Email: <code className="font-semibold">admin@jelajahtritis.id</code>
            </p>
            <p>
              Sandi: <code className="font-semibold">TritisAdmin2026!</code>
            </p>
            <p className="mt-1.5 text-[11px] text-earth-500">
              Segera ubah melalui file <code>.env</code> sebelum publikasi.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
