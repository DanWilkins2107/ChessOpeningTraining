import type { SupabaseClient } from 'npm:@supabase/supabase-js@2.116.0';
import { combineMoveTrees } from '../../../web/src/elements/combineMoveTrees/combineMoveTrees.ts';
import { deriveExercises } from '../../../web/src/elements/useExercises/elements/exerciseDeriver/elements/deriveExercises/deriveExercises.ts';
import { pickTestExercises } from './pickTestExercises.ts';
import { scoreFinishedTests } from './scoreFinishedTests.ts';
import type { TestLine } from './TestLine.ts';
import { toTestLine } from './toTestLine.ts';

type Clients = { admin: SupabaseClient; callerClient: SupabaseClient };

export async function startOrResumeDailyTest(
  { admin, callerClient }: Clients,
  userId: string,
  day: string,
) {
  await scoreFinishedTests(callerClient);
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

async function savedTest(callerClient: SupabaseClient, day: string) {
  const { data } = await callerClient
    .from('daily_tests')
    .select('day, lines, line_index, move_index, results, score')
    .eq('day', day)
    .maybeSingle()
    .throwOnError();
  return data;
}

async function generateLines(
  callerClient: SupabaseClient,
): Promise<TestLine[]> {
  const { data: moveTrees } = await callerClient
    .from('move_trees')
    .select('id, side, moves, startFen:start_fen')
    .throwOnError();
  const trees = combineMoveTrees(moveTrees);
  return pickTestExercises(deriveExercises(trees)).map((exercise) =>
    toTestLine(trees, exercise),
  );
}
