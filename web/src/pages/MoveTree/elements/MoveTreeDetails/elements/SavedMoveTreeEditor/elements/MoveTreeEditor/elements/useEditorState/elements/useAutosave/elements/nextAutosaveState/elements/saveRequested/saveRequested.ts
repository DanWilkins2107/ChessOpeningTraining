import type { MoveNode } from '../../../../../../../../../../../../../../../../shared/MoveNode/MoveNode';
import type { AutosaveState } from '../../../../shared/AutosaveState/AutosaveState';
import { isLocked } from '../../shared/isLocked/isLocked';
import { lockAndSave } from './elements/lockAndSave/lockAndSave';

export function saveRequested(
  state: AutosaveState,
  moves: MoveNode[],
  overwrites: boolean,
): AutosaveState {
  if (overwrites) return lockAndSave(state, 'conflict', moves);
  if (isLocked(state)) return lockAndSave(state, 'failed', moves);
  return state.status === 'saving'
    ? { ...state, next: { status: 'queued', moves } }
    : { status: 'saving', moves };
}
