import type { ChosenMoveTreesState } from '../../../../../../shared/ChosenMoveTreesState/ChosenMoveTreesState';
import { z } from '../../../../../../z';

export const chosenMoveTreesStateSchema: z.ZodType<ChosenMoveTreesState> =
  z.object({
    chosenMoveTreeIds: z.array(z.string()),
  });
