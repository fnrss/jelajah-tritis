import dotenv from 'dotenv';
dotenv.config();

export const env = {
  port: Number(process.env.PORT || 5000),
  nodeEnv: process.env.NODE_ENV || 'development',
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:5173',
  jwtSecret: process.env.JWT_SECRET || 'jelajah-tritis-dev-secret-change-in-production',
  adminEmail: process.env.ADMIN_EMAIL || 'admin@jelajahtritis.id',
  adminPassword: process.env.ADMIN_PASSWORD || 'TritisAdmin2026!',
  adminName: process.env.ADMIN_NAME || 'Admin Jelajah Tritis',
  supabaseUrl: String(process.env.SUPABASE_URL || '')
    .trim()
    .replace(/\/rest\/v1\/?$/, '')
    .replace(/\/+$/, ''),
  supabaseServiceRoleKey: String(process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim(),
  supabaseBucket: process.env.SUPABASE_STORAGE_BUCKET || 'jelajah-tritis',
};

export const isSupabaseConfigured = Boolean(env.supabaseUrl && env.supabaseServiceRoleKey);
