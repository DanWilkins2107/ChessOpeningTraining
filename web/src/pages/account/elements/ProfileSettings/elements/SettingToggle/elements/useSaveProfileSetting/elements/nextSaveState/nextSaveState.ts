import type { SaveEvent } from '../../shared/SaveEvent/SaveEvent';
import type { SaveState } from '../../shared/SaveState/SaveState';

type Chose = Extract<SaveEvent, { type: 'chose' }>;
type Saving = Extract<SaveState, { status: 'saving' }>;

function onChose(state: SaveState, { value, loaded }: Chose): SaveState {
  // The save in flight picks up the new choice when it returns.
  if (state.status === 'saving') return { ...state, chosen: value };
  const stored = state.status === 'untouched' ? loaded : state.stored;
  return { status: 'waiting', chosen: value, stored };
}

function saveOr(
  settled: 'unchanged' | 'saved',
  chosen: boolean,
  stored: boolean,
): SaveState {
  return chosen === stored
    ? { status: settled, chosen, stored }
    : { status: 'saving', chosen, stored, sending: chosen };
}

function whileSaving(state: Saving, event: SaveEvent): SaveState {
  const { chosen, stored, sending } = state;
  if (event.type === 'stored') return saveOr('saved', chosen, sending);
  if (event.type === 'refused') {
    return { status: 'failed', chosen: stored, stored };
  }
  return state;
}

export function nextSaveState(state: SaveState, event: SaveEvent): SaveState {
  if (event.type === 'chose') return onChose(state, event);
  if (state.status === 'saving') return whileSaving(state, event);
  if (state.status === 'waiting' && event.type === 'waited') {
    return saveOr('unchanged', state.chosen, state.stored);
  }
  return state;
}
