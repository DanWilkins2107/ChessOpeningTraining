import { useSuspenseQuery } from '@tanstack/react-query';
import { useAuthenticatedUser } from '../../../../../../shared/useAuthenticatedUser/useAuthenticatedUser';
import { MOVE_TREE_QUERY_KEY } from './useMoveTree.constants';
import { fetchMoveTree } from './elements/fetchMoveTree/fetchMoveTree';

export function useMoveTree(moveTreeId: string) {
  const userId = useAuthenticatedUser().id;
  const { data: moveTree, refetch } = useSuspenseQuery({
    queryKey: [MOVE_TREE_QUERY_KEY, userId, moveTreeId],
    queryFn: () => fetchMoveTree(moveTreeId),
  });
  return { moveTree, refetch };
}
