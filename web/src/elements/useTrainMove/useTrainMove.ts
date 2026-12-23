// fallow-ignore-file unused-file -- aaf71c83 2027-01-29 landed ahead of the training session (aaf71c83), its first consumer.
import { useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { localDay } from '../../shared/localDay/localDay';
import { useAuthenticatedUser } from '../../shared/useAuthenticatedUser/useAuthenticatedUser';
import { addTrainingResult } from '../addTrainingResult/addTrainingResult';
import type { Confidence } from '../Confidence/Confidence';
import { sendTrainingEvent } from '../sendTrainingEvent/sendTrainingEvent';
import {
  trainingEvent,
  type TrainedMove,
} from '../trainingEvent/trainingEvent';
import { CONFIDENCES_QUERY_KEY } from '../useConfidences/useConfidences.constants';

// Scores each move as it is played. The local confidences change at once and the event is sent in the background,
// so nothing waits on the network. A failed send only loses that move's result, and is not retried.
// outOfSync turns on when the server's trees don't hold the move, e.g. after an edit on another device. Everything
// is then refetched, and it stays on: the page should stop training.
export function useTrainMove() {
  const userId = useAuthenticatedUser().id;
  const queryClient = useQueryClient();
  const [outOfSync, setOutOfSync] = useState(false);

  async function trainMove(move: TrainedMove) {
    const event = trainingEvent(move, localDay(new Date()));
    const sent = sendTrainingEvent(event);

    const queryKey = [CONFIDENCES_QUERY_KEY, userId];
    // A refetch already under way could land without this event and undo it.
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
