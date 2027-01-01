import type { MoveNode } from '../../../../../../../../../../../../../../shared/MoveNode/MoveNode';
import type { SaveLock } from '../../../../../../shared/SaveLock/SaveLock';
import type { AutosaveEvent } from '../../shared/AutosaveEvent/AutosaveEvent';
import type { AutosaveState } from '../../shared/AutosaveState/AutosaveState';

const isLocked = (state: AutosaveState) =>
  state.status === 'locked' || state.status === 'lockedAndSaving';

function edited(
  state: AutosaveState,
  moves: MoveNode[],
  delay: number,
): AutosaveState {
  // Retrying or overwriting sends the latest moves, so this edit isn't lost.
  if (isLocked(state)) return state;
  const waiting = { status: 'waiting', timer: { moves, delay } } as const;
  return state.status === 'saving' ? { ...state, next: waiting } : waiting;
}

function timerCancelled(state: AutosaveState): AutosaveState {
  if (state.status === 'waiting') return { status: 'idle' };
  if (state.status === 'saving' && state.next?.status === 'waiting') {
    return { status: 'saving', moves: state.moves };
  }
  return state;
}

function lockAndSave(
  state: AutosaveState,
  reason: SaveLock['reason'],
  moves: MoveNode[],
): AutosaveState {
  return state.status === 'saving' || state.status === 'lockedAndSaving'
    ? { status: 'lockedAndSaving', reason, moves: state.moves, queued: moves }
    : { status: 'lockedAndSaving', reason, moves };
}

function saveRequested(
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

function unlocked(state: AutosaveState): AutosaveState {
  if (state.status === 'locked') return { status: 'idle' };
  if (state.status !== 'lockedAndSaving') return state;
  const { moves, queued } = state;
  return {
    status: 'saving',
    moves,
    next: queued && { status: 'queued', moves: queued },
  };
}

function startNextOrIdle(state: AutosaveState): AutosaveState {
  const unlockedState = unlocked(state);
  if (unlockedState.status !== 'saving') return unlockedState;
  if (!unlockedState.next) return { status: 'idle' };
  return unlockedState.next.status === 'queued'
    ? { status: 'saving', moves: unlockedState.next.moves }
    : unlockedState.next;
}

function failed(state: AutosaveState, retryDelay?: number): AutosaveState {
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

function saveEnded(
  state: AutosaveState,
  event: Extract<AutosaveEvent, { type: 'finished' | 'failed' | 'locked' }>,
): AutosaveState {
  switch (event.type) {
    case 'finished':
      return startNextOrIdle(state);
    case 'failed':
      return failed(state, event.retryDelay);
    case 'locked':
      return { status: 'locked', reason: event.reason };
  }
}

export function nextAutosaveState(
  state: AutosaveState,
  event: AutosaveEvent,
): AutosaveState {
  switch (event.type) {
    case 'edited':
      return edited(state, event.moves, event.delay);
    case 'timerCancelled':
      return timerCancelled(state);
    case 'saveRequested':
      return saveRequested(state, event.moves, event.overwrites);
    case 'reverted':
      return unlocked(state);
    default:
      return saveEnded(state, event);
  }
}
