import {
  MAX_LINES,
  MAX_PLIES_PER_LINE,
} from '../../../../../../../../../../../../shared/movesCaps/movesCaps.constants';
import type { MovesCap } from '../../../../shared/MovesCap/MovesCap';
import { NEW_TREE_ADVICE } from './capErrorWording.constants';

type CapErrorWording = { title: string; advice?: string };

export const capErrorWording: Record<MovesCap, CapErrorWording> = {
  lines: {
    title: `A move tree can have at most ${MAX_LINES} lines`,
    advice: NEW_TREE_ADVICE,
  },
  plies: {
    title: `A line can be at most ${MAX_PLIES_PER_LINE / 2} moves long`,
  },
  size: { title: 'This move tree is full', advice: NEW_TREE_ADVICE },
};
