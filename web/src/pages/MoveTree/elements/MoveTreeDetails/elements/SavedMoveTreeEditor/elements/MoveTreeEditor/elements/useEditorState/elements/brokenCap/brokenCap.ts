import { mapMovesToLineArray } from '../../../../../../../../../../../../shared/mapMovesToLineArray/mapMovesToLineArray';
import type { MoveNode } from '../../../../../../../../../../../../shared/MoveNode/MoveNode';
import {
  MAX_LINES,
  MAX_MOVES_BYTES,
  MAX_PLIES_PER_LINE,
} from '../../../../../../../../../../../../shared/movesCaps/movesCaps.constants';
import type { MovesCap } from '../../../../shared/MovesCap/MovesCap';
import { storedBytes } from './elements/storedBytes/storedBytes';

// The cap the database would refuse these moves for, if any.
export function brokenCap(tree: MoveNode[]): MovesCap | undefined {
  const lines = mapMovesToLineArray(tree);
  if (lines.length > MAX_LINES) return 'lines';
  if (lines.some((line) => line.length > MAX_PLIES_PER_LINE)) return 'plies';
  if (storedBytes(tree) > MAX_MOVES_BYTES) return 'size';
}
