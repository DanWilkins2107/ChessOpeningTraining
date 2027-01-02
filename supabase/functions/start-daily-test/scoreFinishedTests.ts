import type { SupabaseClient } from 'npm:@supabase/supabase-js@2.116.0';
import { testScore } from '../../../web/src/elements/testScore/testScore.ts';
import { DAILY_TEST_LINES } from '../../../web/src/shared/dailyTestLines/dailyTestLines.constants.ts';

// Tests finished before the last answer saved a score.
export async function scoreFinishedTests(callerClient: SupabaseClient) {
  const { data: unscoredTests } = await callerClient
    .from('daily_tests')
    .select('day, results')
    .eq('line_index', DAILY_TEST_LINES)
    .is('score', null)
    .throwOnError();
  await Promise.all(
    unscoredTests.map(({ day, results }) =>
      callerClient
        .from('daily_tests')
        .update({ score: testScore(results) })
        .eq('day', day)
        .throwOnError(),
    ),
  );
}
