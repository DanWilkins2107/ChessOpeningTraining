import { admin } from '../_shared/admin.ts';
import { respond } from '../_shared/respond.ts';
import { serveSignedInPost } from '../_shared/serveSignedInPost.ts';
import { bodySchema } from './bodySchema.ts';
import { createCallerClient } from './createCallerClient.ts';
import { startOrResumeDailyTest } from './startOrResumeDailyTest.ts';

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
