import { movesSchema } from '../../../../../../../../../../shared/movesSchema/movesSchema';
import { Side } from '../../../../../../../../../../shared/Side/Side';
import { z } from '../../../../../../../../../../z';

export const moveTreesSchema = z.array(
  z.object({
    id: z.string(),
    side: z.enum(Side),
    moves: movesSchema,
    startFen: z.string().nullable(),
  }),
);
