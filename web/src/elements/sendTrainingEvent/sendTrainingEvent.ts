// fallow-ignore-file unused-file -- aaf71c83 2027-01-29 landed ahead of the training session (aaf71c83), its first consumer.
import { FunctionsHttpError } from '@supabase/supabase-js';
import { supabase } from '../../supabase';
import type { TrainingEvent } from '../trainingEvent/trainingEvent';

// train-moves replies 409 when none of the user's saved trees for the side holds the move.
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
