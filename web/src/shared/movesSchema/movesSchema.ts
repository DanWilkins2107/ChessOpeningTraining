import { z } from '../../z';
import { mapMovesToLineArray } from '../mapMovesToLineArray/mapMovesToLineArray';
import type { MoveNode } from '../MoveNode/MoveNode';
import {
  MAX_LINES,
  MAX_PLIES_PER_LINE,
} from '../movesCaps/movesCaps.constants';
import { moveNodeSchema } from './elements/moveNodeSchema/moveNodeSchema';

export const movesSchema: z.ZodType<MoveNode[]> = z
  .array(moveNodeSchema)
  .refine(
    (tree) =>
      mapMovesToLineArray(tree).every(
        (line) => line.length <= MAX_PLIES_PER_LINE,
      ),
    'A line can be at most 600 plies',
  )
  .refine(
    (tree) => mapMovesToLineArray(tree).length <= MAX_LINES,
    'Moves can have at most 1000 lines',
  );
