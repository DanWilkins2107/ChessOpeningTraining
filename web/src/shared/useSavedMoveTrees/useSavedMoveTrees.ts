import { useSuspenseQuery } from '@tanstack/react-query';
import { useAuthenticatedUser } from '../useAuthenticatedUser/useAuthenticatedUser';
import { fetchSavedMoveTrees } from './elements/fetchSavedMoveTrees/fetchSavedMoveTrees';
import { SAVED_MOVE_TREES_QUERY_KEY } from './useSavedMoveTrees.constants';

export function useSavedMoveTrees() {
  const userId = useAuthenticatedUser().id;
  const { data, refetch } = useSuspenseQuery({
    queryKey: [SAVED_MOVE_TREES_QUERY_KEY, userId],
    queryFn: fetchSavedMoveTrees,
  });
  return { ...data, refetch };
}
