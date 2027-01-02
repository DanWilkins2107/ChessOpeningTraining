import { FunctionsHttpError } from '@supabase/supabase-js';
import { supabase } from '../../../../../../../../supabase';
import type { TrainingEvent } from '../../shared/trainingEvent/trainingEvent';

const MOVE_NOT_FOUND = 409;

export async function sendTrainingEvent(
  event: TrainingEvent,
): Promise<'recorded' | 'failed' | 'moveNotFound'> {
  const { error } = await supabase.functions.invoke('train-moves', {
    body: event,
  });
  if (error === null) return 'recorded';
  return error instanceof FunctionsHttpError &&
    error.context.status === MOVE_NOT_FOUND
    ? 'moveNotFound'
    : 'failed';
}
