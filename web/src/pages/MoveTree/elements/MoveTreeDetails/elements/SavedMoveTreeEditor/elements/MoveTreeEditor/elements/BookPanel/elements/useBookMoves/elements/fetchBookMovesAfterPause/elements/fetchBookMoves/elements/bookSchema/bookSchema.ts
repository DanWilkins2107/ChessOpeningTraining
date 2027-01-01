import { z } from '../../../../../../../../../../../../../../../../../../z';

export const bookSchema = z.object({
  moves: z.array(
    z.object({
      san: z.string(),
      white: z.int(),
      draws: z.int(),
      black: z.int(),
    }),
  ),
});
