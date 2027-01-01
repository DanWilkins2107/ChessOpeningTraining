import type { AutosaveState } from '../../../../shared/AutosaveState/AutosaveState';

export function timerCancelled(state: AutosaveState): AutosaveState {
  if (state.status === 'waiting') return { status: 'idle' };
  if (state.status === 'saving' && state.next?.status === 'waiting') {
    return { status: 'saving', moves: state.moves };
  }
  return state;
}
