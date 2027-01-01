import type { AutosaveState } from '../../../../shared/AutosaveState/AutosaveState';

export const isLocked = (state: AutosaveState) =>
  state.status === 'locked' || state.status === 'lockedAndSaving';
