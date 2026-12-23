import { z } from 'npm:zod@4.5.4';
import { Side } from './Side.ts';

const DAY_MS = 86_400_000;

// The client sends its local date, and every timezone's date is within a day of UTC's.
const isWithinADayOfToday = (day: string) =>
  Math.abs(
    Date.parse(day) - Date.parse(new Date().toISOString().slice(0, 10)),
  ) <= DAY_MS;

// The same patterns as the training_events checks (supabase/migrations/0012_training_events.sql).
// A FEN without the move counters: board, side to move, castling, en passant.
const POSITION =
  /^[1-8pnbrqkPNBRQK]{1,8}(\/[1-8pnbrqkPNBRQK]{1,8}){7} [wb] (-|KQ?k?q?|Qk?q?|kq?|q) (-|[a-h][36])$/;
const SAN = /^(O-O(-O)?|[KQRBN]?[a-h]?[1-8]?x?[a-h][1-8](=[QRBN])?)[+#]?$/;

// The deepest line a move tree allows (validate_move_tree_moves in supabase/migrations/0003_move_trees.sql).
const MAX_PLIES = 600;

export const trainingEventSchema = z
  .object({
    position: z.string().regex(POSITION),
    san: z.string().regex(SAN),
    // The moves from the start up to and including san, to find the move in the user's trees.
    path: z.array(z.string().regex(SAN)).min(1).max(MAX_PLIES),
    correct: z.boolean(),
    side: z.enum(Side),
    day: z.iso
      .date()
      .refine(isWithinADayOfToday, 'Day must be within a day of today'),
  })
  .refine((event) => event.path.at(-1) === event.san, 'Path must end in san');

export type TrainingEvent = z.infer<typeof trainingEventSchema>;
