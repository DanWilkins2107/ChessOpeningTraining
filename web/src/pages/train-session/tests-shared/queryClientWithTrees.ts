import { QueryClient } from '@tanstack/react-query';
import { CHOSEN_MOVE_TREES_QUERY_KEY } from '../elements/TrainingExercises/elements/useChosenMoveTrees/useChosenMoveTrees.constants';
import { authUserQuery } from '../../../shared/authUserQuery/authUserQuery';
import type { ChosenMoveTree } from '../../../shared/ChosenMoveTree/ChosenMoveTree';
import { CONFIDENCES_QUERY_KEY } from '../../../shared/useConfidences/useConfidences.constants';
import { buildUser } from '../../../tests-shared/buildUser';

export function queryClientWithTrees(trees: ChosenMoveTree[]) {
  const user = buildUser();
  // Not createQueryClient, which signs the user out once it finds no session.
  const client = new QueryClient();
  client.setQueryData(authUserQuery.queryKey, user);
  client.setQueryData([CHOSEN_MOVE_TREES_QUERY_KEY, user.id, []], trees);
  client.setQueryData([CONFIDENCES_QUERY_KEY, user.id], []);
  return client;
}
