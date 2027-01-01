import type { AutosaveState } from '../../../../shared/AutosaveState/AutosaveState';

export function unlocked(state: AutosaveState): AutosaveState {
  if (state.status === 'locked') return { status: 'idle' };
  if (state.status !== 'lockedAndSaving') return state;
  const { moves, queued } = state;
  return {
    status: 'saving',
    moves,
    next: queued && { status: 'queued', moves: queued },
  };
}
