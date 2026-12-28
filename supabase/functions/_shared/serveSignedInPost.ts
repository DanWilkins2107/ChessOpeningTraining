import { admin } from './admin.ts';
import { corsHeaders } from './corsHeaders.ts';
import { respond } from './respond.ts';
import { signedInUserId } from './signedInUserId.ts';

type Handler = (
  userId: string,
  body: unknown,
  request: Request,
) => Promise<Response>;

export const serveSignedInPost = (handle: Handler) =>
  Deno.serve(async (request) => {
    if (request.method === 'OPTIONS') {
      return new Response(null, { headers: corsHeaders });
    }
    if (request.method !== 'POST') {
      return respond({ error: 'Method not allowed' }, 405);
    }
    const userId = await signedInUserId(admin, request);
    if (!userId) return respond({ error: 'Not signed in' }, 401);
    return handle(userId, await request.json().catch(() => null), request);
  });
