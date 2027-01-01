import { useSuspenseQuery } from '@tanstack/react-query';
import type { Confidence } from '../../../../../../shared/Confidence/Confidence';
import { confidencesQuery } from '../../../../../../shared/confidencesQuery/confidencesQuery';
import { useAuthenticatedUser } from '../../../../../../shared/useAuthenticatedUser/useAuthenticatedUser';

export function useSessionConfidences(): Confidence[] {
  const userId = useAuthenticatedUser().id;
  return useSuspenseQuery({
    ...confidencesQuery(userId),
    // useStartSessionLoads already fetched these when the page opened. Without
    // this, slow trees would make them download a second time.
    refetchOnMount: false,
  }).data;
}
