import { SaveStatus } from '../../../../../../shared/SaveStatus/SaveStatus';
import type { SaveEvent } from '../../../../shared/SaveEvent/SaveEvent';
import type { SaveEventType } from '../../../../shared/SaveEventType/SaveEventType';
import type { SaveState } from '../../../../shared/SaveState/SaveState';

type Chose = Extract<SaveEvent, { type: typeof SaveEventType.Chose }>;

export function stateAfterChoice(
  state: SaveState,
  { value, loadedValue }: Chose,
): SaveState {
  // The save in flight picks up the new choice when it returns.
  if (state.status === SaveStatus.Saving) return { ...state, chosen: value };
  const storedValue =
    state.status === SaveStatus.Untouched ? loadedValue : state.storedValue;
  return { status: SaveStatus.Waiting, chosen: value, storedValue };
}
