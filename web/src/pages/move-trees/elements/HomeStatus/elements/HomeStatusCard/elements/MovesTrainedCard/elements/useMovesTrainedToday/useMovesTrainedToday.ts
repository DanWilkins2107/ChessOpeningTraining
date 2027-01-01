import { useSuspenseQuery } from '@tanstack/react-query';
import { localDay } from '../../../../../../../../../../shared/localDay/localDay';
import { useAuthenticatedUser } from '../../../../../../../../../../shared/useAuthenticatedUser/useAuthenticatedUser';
import { trainingProgressQuery } from '../../../../../../shared/trainingProgressQuery/trainingProgressQuery';

export function useMovesTrainedToday() {
  const userId = useAuthenticatedUser().id;
  const today = localDay(new Date());
  const { data } = useSuspenseQuery(trainingProgressQuery(userId, today));
  return data?.day === today ? data.moves_trained : 0;
}
