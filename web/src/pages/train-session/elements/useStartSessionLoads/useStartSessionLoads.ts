import { useQuery } from '@tanstack/react-query';
import { confidencesQuery } from '../../../../shared/confidencesQuery/confidencesQuery';
import { useUser } from '../../../../shared/useUser/useUser';
import { useChosenMoveTreesQuery } from '../../shared/useChosenMoveTreesQuery/useChosenMoveTreesQuery';

// Starts both loads at once, and holds whichever arrives first until the
// session can show. Nothing here suspends: a suspended component holds nothing,
// so the trees would be dropped after a second and downloaded again.
export function useStartSessionLoads() {
  const userId = useUser()?.id;
  const enabled = userId !== undefined;
  useQuery({ ...useChosenMoveTreesQuery(String(userId)), enabled });
  useQuery({ ...confidencesQuery(String(userId)), enabled });
}
