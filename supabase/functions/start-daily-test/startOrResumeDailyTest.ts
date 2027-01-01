import type { SupabaseClient } from 'npm:@supabase/supabase-js@2.116.0';
import { generateLines } from './generateLines.ts';
import { savedTest } from './savedTest.ts';

type Clients = { admin: SupabaseClient; callerClient: SupabaseClient };

export async function startOrResumeDailyTest(
  { admin, callerClient }: Clients,
  userId: string,
  day: string,
) {
  const saved = await savedTest(callerClient, day);
  if (saved) return saved;

  const lines = await generateLines(callerClient);
  if (lines.length === 0) return null;

  // Another tab may have saved one since. The first saved stands.
  await admin
    .from('daily_tests')
    .upsert(
      { owner_id: userId, day, lines },
      { onConflict: 'owner_id,day', ignoreDuplicates: true },
    )
    .throwOnError();
  return savedTest(callerClient, day);
}
