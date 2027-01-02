import { FunctionsHttpError } from '@supabase/supabase-js';
import { supabase } from '../../../../../../../../supabase';
import type { TrainingEvent } from '../../shared/trainingEvent/trainingEvent';
import { MOVE_NOT_FOUND } from './sendTrainingEvent.constants';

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
