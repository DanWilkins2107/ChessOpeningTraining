import { z } from '../../../../../../z';
import { Side } from '../../../../../Side/Side';

export const confidencesSchema = z.array(
  z.object({
    side: z.enum(Side),
    position: z.string(),
    san: z.string(),
    confidence: z.int(),
  }),
);
