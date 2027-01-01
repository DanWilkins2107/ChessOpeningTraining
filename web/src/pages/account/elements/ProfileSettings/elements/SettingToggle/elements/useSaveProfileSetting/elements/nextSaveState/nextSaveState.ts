import type { SaveEvent } from '../../shared/SaveEvent/SaveEvent';
import type { SaveState } from '../../shared/SaveState/SaveState';

type Chose = Extract<SaveEvent, { type: 'chose' }>;
type Saving = Extract<SaveState, { status: 'saving' }>;

function stateAfterChoice(
  state: SaveState,
  { value, loadedValue }: Chose,
): SaveState {
  // The save in flight picks up the new choice when it returns.
  if (state.status === 'saving') return { ...state, chosen: value };
  const storedValue =
    state.status === 'untouched' ? loadedValue : state.storedValue;
  return { status: 'waiting', chosen: value, storedValue };
}

function saveUnlessStored(
  statusIfStored: 'unchanged' | 'saved',
  chosen: boolean,
  storedValue: boolean,
): SaveState {
  return chosen === storedValue
    ? { status: statusIfStored, chosen, storedValue }
    : { status: 'saving', chosen, storedValue, valueBeingSent: chosen };
}

function nextStateWhileSaving(state: Saving, event: SaveEvent): SaveState {
  const { chosen, storedValue, valueBeingSent } = state;
  if (event.type === 'saveSucceeded') {
    return saveUnlessStored('saved', chosen, valueBeingSent);
  }
  if (event.type === 'saveFailed') {
    return { status: 'failed', chosen: storedValue, storedValue };
  }
  return state;
}

export function nextSaveState(state: SaveState, event: SaveEvent): SaveState {
  if (event.type === 'chose') return stateAfterChoice(state, event);
  if (state.status === 'saving') return nextStateWhileSaving(state, event);
  if (state.status === 'waiting' && event.type === 'saveDelayEnded') {
    return saveUnlessStored('unchanged', state.chosen, state.storedValue);
  }
  return state;
}
