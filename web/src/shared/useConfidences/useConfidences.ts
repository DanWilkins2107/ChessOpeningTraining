import { useSuspenseQuery } from '@tanstack/react-query';
import { confidencesQuery } from '../confidencesQuery/confidencesQuery';
import { useAuthenticatedUser } from '../useAuthenticatedUser/useAuthenticatedUser';

export function useConfidences() {
  const userId = useAuthenticatedUser().id;
  return useSuspenseQuery(confidencesQuery(userId)).data;
}
