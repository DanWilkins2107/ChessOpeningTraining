import { useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { localDay } from '../../../../../../shared/localDay/localDay';
import { useAuthenticatedUser } from '../../../../../../shared/useAuthenticatedUser/useAuthenticatedUser';
import { addTrainingResult } from './elements/addTrainingResult/addTrainingResult';
import type { ChosenMoveTree } from '../../../../../../shared/ChosenMoveTree/ChosenMoveTree';
import type { Confidence } from '../../../../../../shared/Confidence/Confidence';
import { holdingMoveTreeId } from './elements/holdingMoveTreeId/holdingMoveTreeId';
import { sendTrainingEvent } from './elements/sendTrainingEvent/sendTrainingEvent';
import type { TrainedMove } from '../../../../../../shared/TrainedMove/TrainedMove';
import { trainingEvent } from './shared/trainingEvent/trainingEvent';
import { CONFIDENCES_QUERY_KEY } from '../../../../../../shared/confidencesQuery/confidencesQuery.constants';

export function useTrainMove(trees: ChosenMoveTree[]) {
  const userId = useAuthenticatedUser().id;
  const queryClient = useQueryClient();
  const [outOfSync, setOutOfSync] = useState(false);

  async function trainMove(move: TrainedMove) {
    const moveTreeId = holdingMoveTreeId(trees, move);
    const event = trainingEvent(move, moveTreeId, localDay(new Date()));
    const sent = sendTrainingEvent(event);

    const queryKey = [CONFIDENCES_QUERY_KEY, userId];
    await queryClient.cancelQueries({ queryKey });
    queryClient.setQueryData<Confidence[]>(
      queryKey,
      (confidences) => confidences && addTrainingResult(confidences, event),
    );

    if ((await sent) === 'moveNotFound') {
      setOutOfSync(true);
      await queryClient.invalidateQueries();
    }
  }

  return { trainMove, outOfSync };
}
