import { createClient } from 'npm:@supabase/supabase-js@2.116.0';
// Deno's own build of postgres.js, not npm:postgres. The npm build looks the host up through Deno's Node DNS
// shim, which rejects hostnames with underscores, and locally the database is at supabase_db_<project_id>.
import postgres from 'https://deno.land/x/postgresjs@v3.4.7/mod.js';
import { env } from './env.ts';
import { signedInUserId } from './signedInUserId.ts';
import { trainMove } from './trainMove.ts';
import { trainingEventSchema } from './trainingEvent.ts';

const admin = createClient(env.SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, {
  auth: { persistSession: false, autoRefreshToken: false },
});
const sql = postgres(env.SUPABASE_DB_URL);

const corsHeaders = {
  'Access-Control-Allow-Origin': env.ALLOWED_ORIGIN,
  'Access-Control-Allow-Headers':
    'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST',
};

const respond = (body: object, status: number) =>
  Response.json(body, { status, headers: corsHeaders });

async function handleTraining(request: Request) {
  const userId = await signedInUserId(admin, request);
  if (!userId) return respond({ error: 'Not signed in' }, 401);

  const event = trainingEventSchema.safeParse(
    await request.json().catch(() => null),
  );
  if (!event.success) return respond({ error: event.error.message }, 400);

  if ((await trainMove(sql, userId, event.data)) === 'moveNotFound') {
    return respond({ error: 'Move not found' }, 409);
  }
  return new Response(null, { status: 204, headers: corsHeaders });
}

Deno.serve((request) => {
  if (request.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }
  if (request.method !== 'POST') {
    return respond({ error: 'Method not allowed' }, 405);
  }
  return handleTraining(request);
});
