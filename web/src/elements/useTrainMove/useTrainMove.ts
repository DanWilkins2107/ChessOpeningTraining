// fallow-ignore-file unused-file -- aaf71c83 2027-01-29 landed ahead of the training session (aaf71c83), its first consumer.
import { useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { localDay } from '../../shared/localDay/localDay';
import { useAuthenticatedUser } from '../../shared/useAuthenticatedUser/useAuthenticatedUser';
import { addTrainingResult } from './elements/addTrainingResult/addTrainingResult';
import type { ChosenMoveTree } from '../../shared/ChosenMoveTree/ChosenMoveTree';
import type { Confidence } from '../../shared/Confidence/Confidence';
import { holdingMoveTreeId } from './elements/holdingMoveTreeId/holdingMoveTreeId';
import { sendTrainingEvent } from './elements/sendTrainingEvent/sendTrainingEvent';
import type { TrainedMove } from '../../shared/TrainedMove/TrainedMove';
import { trainingEvent } from './shared/trainingEvent/trainingEvent';
import { CONFIDENCES_QUERY_KEY } from '../../shared/useConfidences/useConfidences.constants';

export function useTrainMove(trees: ChosenMoveTree[]) {
  const userId = useAuthenticatedUser().id;
  const queryClient = useQueryClient();
  const [outOfSync, setOutOfSync] = useState(false);

  async function trainMove(move: TrainedMove) {
    const moveTreeId = holdingMoveTreeId(trees, move.side, move.path);
    const event = trainingEvent(move, moveTreeId, localDay(new Date()));
    // Awaited last, so nothing on screen waits on the network. A failed send only loses this move's result.
    const sent = sendTrainingEvent(event);

    const queryKey = [CONFIDENCES_QUERY_KEY, userId];
    // A refetch already under way could land without this event and undo it.
    await queryClient.cancelQueries({ queryKey });
    queryClient.setQueryData<Confidence[]>(
      queryKey,
      (confidences) => confidences && addTrainingResult(confidences, event),
    );

    if ((await sent) === 'moveNotFound') {
      // The server's copy of the tree changed, e.g. on another device. This stays on: the page should stop training.
      setOutOfSync(true);
      await queryClient.invalidateQueries();
    }
  }

  return { trainMove, outOfSync };
}
