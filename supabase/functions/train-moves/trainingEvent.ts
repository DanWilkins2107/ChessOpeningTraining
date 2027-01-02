import { z } from 'npm:zod@4.5.4';
import { daySchema } from '../_shared/daySchema.ts';
import { Side } from './Side.ts';
import { POSITION, SAN } from './trainingEvent.constants.ts';

export const trainingEventSchema = z
  .object({
    position: z.string().regex(POSITION),
    san: z.string().regex(SAN),
    moveTreeId: z.uuid(),
    path: z.array(z.string().regex(SAN)),
    correct: z.boolean(),
    side: z.enum(Side),
    day: daySchema,
  })
  .refine((event) => event.path.at(-1) === event.san, 'Path must end in san');

export type TrainingEvent = z.infer<typeof trainingEventSchema>;
