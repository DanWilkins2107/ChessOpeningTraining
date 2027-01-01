import type { SupabaseClient } from 'npm:@supabase/supabase-js@2.116.0';
import { combineMoveTrees } from '../../../web/src/elements/combineMoveTrees/combineMoveTrees.ts';
import { deriveExercises } from '../../../web/src/elements/useExercises/elements/exerciseDeriver/elements/deriveExercises/deriveExercises.ts';
import { pickTestExercises } from './pickTestExercises.ts';
import type { TestLine } from './TestLine.ts';
import { toTestLine } from './toTestLine.ts';

export async function generateLines(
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
