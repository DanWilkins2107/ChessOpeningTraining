import { z } from '../../../../../../../../../../../../z';
import type { NewTreeState } from '../../../../shared/NewTreeState/NewTreeState';

export const newTreeStateSchema: z.ZodType<NewTreeState> = z.object({
  openAtLastMove: z.literal(true),
});
