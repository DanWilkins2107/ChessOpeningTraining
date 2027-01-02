import { useQuery } from '@tanstack/react-query';
import { confidencesQuery } from '../../../../shared/confidencesQuery/confidencesQuery';
import { useUser } from '../../../../shared/useUser/useUser';
import { useChosenMoveTreesQuery } from '../../shared/useChosenMoveTreesQuery/useChosenMoveTreesQuery';

export function useStartSessionLoads() {
  const userId = useUser()?.id;
  const enabled = userId !== undefined;
  useQuery({ ...useChosenMoveTreesQuery(String(userId)), enabled });
  useQuery({ ...confidencesQuery(String(userId)), enabled });
}
