import { createClient } from '@supabase/supabase-js';
import { env, isSupabaseConfigured } from './env.js';

export const supabase = isSupabaseConfigured
  ? createClient(env.supabaseUrl, env.supabaseServiceRoleKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    })
  : null;
