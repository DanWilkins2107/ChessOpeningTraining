import type { MoveNode } from '../../../../../../../../../../../../../../../../../../shared/MoveNode/MoveNode';
import type { SaveLock } from '../../../../../../../../../../shared/SaveLock/SaveLock';
import type { AutosaveState } from '../../../../../../shared/AutosaveState/AutosaveState';

export function lockAndSave(
  state: AutosaveState,
  reason: SaveLock['reason'],
  moves: MoveNode[],
): AutosaveState {
  return state.status === 'saving' || state.status === 'lockedAndSaving'
    ? { status: 'lockedAndSaving', reason, moves: state.moves, queued: moves }
    : { status: 'lockedAndSaving', reason, moves };
}
