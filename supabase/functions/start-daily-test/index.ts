import { createClient } from 'npm:@supabase/supabase-js@2.116.0';
import { z } from 'npm:zod@4.5.4';
import { admin } from '../_shared/admin.ts';
import { daySchema } from '../_shared/daySchema.ts';
import { env } from '../_shared/env.ts';
import { respond } from '../_shared/respond.ts';
import { serveSignedInPost } from '../_shared/serveSignedInPost.ts';
import { startOrResumeDailyTest } from './startOrResumeDailyTest.ts';

const bodySchema = z.object({ day: daySchema });

// Acts as the caller, so row-level security limits it to their rows.
const createCallerClient = (request: Request) =>
  createClient(env.SUPABASE_URL, env.SUPABASE_ANON_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: {
      headers: { Authorization: request.headers.get('Authorization') ?? '' },
    },
  });

serveSignedInPost(async (userId, body, request) => {
  const parsed = bodySchema.safeParse(body);
  if (!parsed.success) return respond({ error: parsed.error.message }, 400);

  const test = await startOrResumeDailyTest(
    { admin, callerClient: createCallerClient(request) },
    userId,
    parsed.data.day,
  );
  // A null test means no move tree has a move to ask.
  return respond({ test }, 200);
});
