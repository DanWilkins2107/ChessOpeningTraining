import { z } from 'npm:zod@4.5.4';
import { daySchema } from '../_shared/daySchema.ts';
import { Side } from './Side.ts';

// The same patterns as the training_events checks (supabase/schemas/tables/training_events.sql).
// A FEN without the move counters: board, side to move, castling, en passant.
const POSITION =
  /^[1-8pnbrqkPNBRQK]{1,8}(\/[1-8pnbrqkPNBRQK]{1,8}){7} [wb] (-|KQ?k?q?|Qk?q?|kq?|q) (-|[a-h][36])$/;
const SAN = /^(O-O(-O)?|[KQRBN]?[a-h]?[1-8]?x?[a-h][1-8](=[QRBN])?)[+#]?$/;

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
