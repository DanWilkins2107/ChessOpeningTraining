import type { AutosaveState } from '../../../../../../shared/AutosaveState/AutosaveState';
import { isLocked } from '../../../../shared/isLocked/isLocked';
import { startNextOrIdle } from '../../shared/startNextOrIdle/startNextOrIdle';

export function failed(
  state: AutosaveState,
  retryDelay?: number,
): AutosaveState {
  if (isLocked(state)) return { status: 'locked', reason: 'failed' };
  // A newer edit has its own save coming, so only the newest moves are retried.
  if (state.status !== 'saving' || state.next || retryDelay === undefined) {
    return startNextOrIdle(state);
  }
  return {
    status: 'waiting',
    timer: { moves: state.moves, delay: retryDelay },
  };
}
