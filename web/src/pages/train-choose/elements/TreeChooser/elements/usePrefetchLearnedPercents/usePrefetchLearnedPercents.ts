import { usePrefetchQuery } from '@tanstack/react-query';
import { confidencesQuery } from '../../../../../../shared/confidencesQuery/confidencesQuery';
import { useAuthenticatedUser } from '../../../../../../shared/useAuthenticatedUser/useAuthenticatedUser';
import { moveTreesWithMovesQuery } from '../../shared/moveTreesWithMovesQuery/moveTreesWithMovesQuery';

// useLearnedPercents only runs once the repertoire has loaded. Starting its two
// requests here means they load alongside the repertoire, not after it.
export function usePrefetchLearnedPercents() {
  const userId = useAuthenticatedUser().id;
  usePrefetchQuery(moveTreesWithMovesQuery(userId));
  usePrefetchQuery(confidencesQuery(userId));
}
