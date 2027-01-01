import type { AutosaveEvent } from '../../shared/AutosaveEvent/AutosaveEvent';
import type { AutosaveState } from '../../shared/AutosaveState/AutosaveState';
import { unlocked } from './shared/unlocked/unlocked';
import { edited } from './elements/edited/edited';
import { timerCancelled } from './elements/timerCancelled/timerCancelled';
import { saveRequested } from './elements/saveRequested/saveRequested';
import { saveEnded } from './elements/saveEnded/saveEnded';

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
