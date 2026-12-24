import { useSuspenseQuery } from '@tanstack/react-query';
import { localDay } from '../../../../../../../../shared/localDay/localDay';
import { useAuthenticatedUser } from '../../../../../../../../shared/useAuthenticatedUser/useAuthenticatedUser';
import { trainingProgress } from './elements/trainingProgress/trainingProgress';
import { trainingProgressQuery } from '../../../../shared/trainingProgressQuery/trainingProgressQuery';

export function useTrainingProgress() {
  const userId = useAuthenticatedUser().id;
  const today = localDay(new Date());
  const { data } = useSuspenseQuery(trainingProgressQuery(userId, today));
  return trainingProgress(data, today);
}
