import { useSuspenseQuery } from '@tanstack/react-query';
import { useMemo } from 'react';
import { useAuthenticatedUser } from '../../../../../../shared/useAuthenticatedUser/useAuthenticatedUser';
import { useConfidences } from '../../../../../../shared/useConfidences/useConfidences';
import { moveTreesWithMovesQuery } from '../../shared/moveTreesWithMovesQuery/moveTreesWithMovesQuery';
import { learnedPercents } from './elements/learnedPercents/learnedPercents';

export function useLearnedPercents() {
  const userId = useAuthenticatedUser().id;
  const { data: moveTrees } = useSuspenseQuery(moveTreesWithMovesQuery(userId));
  const confidences = useConfidences();
  return useMemo(
    () => learnedPercents(moveTrees, confidences),
    [moveTrees, confidences],
  );
}
