import { createClient } from 'npm:@supabase/supabase-js@2.116.0';
import { env } from './env.ts';

export const admin = createClient(
  env.SUPABASE_URL,
  env.SUPABASE_SERVICE_ROLE_KEY,
  { auth: { persistSession: false, autoRefreshToken: false } },
);
