import type { MoveNode } from '../../../../../../../../../../../../../../../../shared/MoveNode/MoveNode';
import type { AutosaveState } from '../../../../shared/AutosaveState/AutosaveState';
import { isLocked } from '../../shared/isLocked/isLocked';

export function edited(
  state: AutosaveState,
  moves: MoveNode[],
  delay: number,
): AutosaveState {
  // Retrying or overwriting sends the latest moves, so this edit isn't lost.
  if (isLocked(state)) return state;
  const waiting = { status: 'waiting', timer: { moves, delay } } as const;
  return state.status === 'saving' ? { ...state, next: waiting } : waiting;
}
