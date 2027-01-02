import { createClient } from 'npm:@supabase/supabase-js@2.116.0';
import { env } from '../_shared/env.ts';

// Acts as the caller, so row-level security limits it to their rows.
export const createCallerClient = (request: Request) =>
  createClient(env.SUPABASE_URL, env.SUPABASE_ANON_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: {
      headers: { Authorization: request.headers.get('Authorization') ?? '' },
    },
  });
