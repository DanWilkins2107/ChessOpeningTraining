import { SaveStatus } from '../../../../shared/SaveStatus/SaveStatus';
import type { SaveEvent } from '../../shared/SaveEvent/SaveEvent';
import { SaveEventType } from '../../shared/SaveEventType/SaveEventType';
import type { SaveState } from '../../shared/SaveState/SaveState';
import { nextStateWhileSaving } from './elements/nextStateWhileSaving/nextStateWhileSaving';
import { stateAfterChoice } from './elements/stateAfterChoice/stateAfterChoice';
import { saveUnlessStored } from './shared/saveUnlessStored/saveUnlessStored';

export function nextSaveState(state: SaveState, event: SaveEvent): SaveState {
  if (event.type === SaveEventType.Chose) return stateAfterChoice(state, event);
  if (state.status === SaveStatus.Saving) {
    return nextStateWhileSaving(state, event);
  }
  if (
    state.status === SaveStatus.Waiting &&
    event.type === SaveEventType.SaveDelayEnded
  ) {
    return saveUnlessStored(
      SaveStatus.Unchanged,
      state.chosen,
      state.storedValue,
    );
  }
  return state;
}
