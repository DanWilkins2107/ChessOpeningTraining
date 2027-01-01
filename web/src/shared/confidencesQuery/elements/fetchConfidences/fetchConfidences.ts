import { supabase } from '../../../../supabase';
import type { Confidence } from '../../../Confidence/Confidence';
import { confidencesSchema } from './elements/confidencesSchema/confidencesSchema';

export async function fetchConfidences(): Promise<Confidence[]> {
  const { data, error } = await supabase.rpc('get_confidences');
  if (error) throw error;
  return confidencesSchema.parse(data);
}
