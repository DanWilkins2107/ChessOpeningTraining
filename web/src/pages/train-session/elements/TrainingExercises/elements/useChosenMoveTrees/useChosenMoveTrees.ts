import { useSuspenseQuery } from '@tanstack/react-query';
import type { ChosenMoveTree } from '../../../../../../shared/ChosenMoveTree/ChosenMoveTree';
import { useAuthenticatedUser } from '../../../../../../shared/useAuthenticatedUser/useAuthenticatedUser';
import { useChosenMoveTreesQuery } from '../../../../shared/useChosenMoveTreesQuery/useChosenMoveTreesQuery';

export function useChosenMoveTrees(): ChosenMoveTree[] {
  const userId = useAuthenticatedUser().id;
  return useSuspenseQuery(useChosenMoveTreesQuery(userId)).data;
}
