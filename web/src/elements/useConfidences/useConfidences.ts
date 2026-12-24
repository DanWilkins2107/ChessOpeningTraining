// fallow-ignore-file unused-file -- b91f8908 2027-01-29 landed ahead of the training session (aaf71c83), its first consumer.
import { useSuspenseQuery } from '@tanstack/react-query';
import { useAuthenticatedUser } from '../../shared/useAuthenticatedUser/useAuthenticatedUser';
import { supabase } from '../../supabase';
import { z } from '../../z';
import type { Confidence } from '../../shared/Confidence/Confidence';
import { Side } from '../../shared/Side/Side';
import { CONFIDENCES_QUERY_KEY } from './useConfidences.constants';

const confidencesSchema = z.array(
  z.object({
    side: z.enum(Side),
    position: z.string(),
    san: z.string(),
    confidence: z.int(),
  }),
);

async function fetchConfidences(): Promise<Confidence[]> {
  const { data, error } = await supabase.rpc('get_confidences');
  if (error) throw error;
  return confidencesSchema.parse(data);
}

export function useConfidences() {
  const userId = useAuthenticatedUser().id;
  return useSuspenseQuery({
    queryKey: [CONFIDENCES_QUERY_KEY, userId],
    queryFn: fetchConfidences,
  }).data;
}
