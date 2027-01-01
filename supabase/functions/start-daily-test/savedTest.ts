import type { SupabaseClient } from 'npm:@supabase/supabase-js@2.116.0';

export async function savedTest(callerClient: SupabaseClient, day: string) {
  const { data } = await callerClient
    .from('daily_tests')
    .select('day, lines, line_index, move_index, results, score')
    .eq('day', day)
    .maybeSingle()
    .throwOnError();
  return data;
}
