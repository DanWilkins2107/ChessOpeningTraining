import type { AutosaveState } from '../../../../../../shared/AutosaveState/AutosaveState';
import { unlocked } from '../../../../shared/unlocked/unlocked';

export function startNextOrIdle(state: AutosaveState): AutosaveState {
  const unlockedState = unlocked(state);
  if (unlockedState.status !== 'saving') return unlockedState;
  if (!unlockedState.next) return { status: 'idle' };
  return unlockedState.next.status === 'queued'
    ? { status: 'saving', moves: unlockedState.next.moves }
    : unlockedState.next;
}
