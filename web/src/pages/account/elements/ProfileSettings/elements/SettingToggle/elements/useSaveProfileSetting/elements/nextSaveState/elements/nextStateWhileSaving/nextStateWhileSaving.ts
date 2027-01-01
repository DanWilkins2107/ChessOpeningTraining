import { SaveStatus } from '../../../../../../shared/SaveStatus/SaveStatus';
import type { SaveEvent } from '../../../../shared/SaveEvent/SaveEvent';
import { SaveEventType } from '../../../../shared/SaveEventType/SaveEventType';
import type { SaveState } from '../../../../shared/SaveState/SaveState';
import { saveUnlessStored } from '../../shared/saveUnlessStored/saveUnlessStored';

type Saving = Extract<SaveState, { status: typeof SaveStatus.Saving }>;

export function nextStateWhileSaving(
  state: Saving,
  event: SaveEvent,
): SaveState {
  const { chosen, storedValue, valueBeingSent } = state;
  if (event.type === SaveEventType.SaveSucceeded) {
    return saveUnlessStored(SaveStatus.Saved, chosen, valueBeingSent);
  }
  if (event.type === SaveEventType.SaveFailed) {
    return { status: SaveStatus.Failed, chosen: storedValue, storedValue };
  }
  return state;
}
