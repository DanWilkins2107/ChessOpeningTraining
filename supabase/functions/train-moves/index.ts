// Deno's own build of postgres.js, not npm:postgres. The npm build looks the host up through Deno's Node DNS
// shim, which rejects hostnames with underscores, and locally the database is at supabase_db_<project_id>.
import postgres from 'https://deno.land/x/postgresjs@v3.4.7/mod.js';
import { corsHeaders } from '../_shared/corsHeaders.ts';
import { env } from '../_shared/env.ts';
import { respond } from '../_shared/respond.ts';
import { serveSignedInPost } from '../_shared/serveSignedInPost.ts';
import { trainMove } from './trainMove.ts';
import { trainingEventSchema } from './trainingEvent.ts';

const sql = postgres(env.SUPABASE_DB_URL);

serveSignedInPost(async (userId, body) => {
  const event = trainingEventSchema.safeParse(body);
  if (!event.success) return respond({ error: event.error.message }, 400);

  if ((await trainMove(sql, userId, event.data)) === 'moveNotFound') {
    return respond({ error: 'Move not found' }, 409);
  }
  return new Response(null, { status: 204, headers: corsHeaders });
});
