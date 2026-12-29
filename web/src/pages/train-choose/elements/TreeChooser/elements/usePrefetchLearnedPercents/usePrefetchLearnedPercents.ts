import { usePrefetchQuery } from '@tanstack/react-query';
import { confidencesQuery } from '../../../../../../shared/confidencesQuery/confidencesQuery';
import { useAuthenticatedUser } from '../../../../../../shared/useAuthenticatedUser/useAuthenticatedUser';
import { moveTreesWithMovesQuery } from '../../shared/moveTreesWithMovesQuery/moveTreesWithMovesQuery';

// Starts useLearnedPercents' loads without waiting for them.
export function usePrefetchLearnedPercents() {
  const userId = useAuthenticatedUser().id;
  usePrefetchQuery(moveTreesWithMovesQuery(userId));
  usePrefetchQuery(confidencesQuery(userId));
}
