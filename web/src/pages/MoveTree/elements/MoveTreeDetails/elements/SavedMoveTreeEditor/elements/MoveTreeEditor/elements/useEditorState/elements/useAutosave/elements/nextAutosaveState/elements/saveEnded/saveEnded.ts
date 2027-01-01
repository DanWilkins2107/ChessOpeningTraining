import type { AutosaveEvent } from '../../../../shared/AutosaveEvent/AutosaveEvent';
import type { AutosaveState } from '../../../../shared/AutosaveState/AutosaveState';
import { startNextOrIdle } from './shared/startNextOrIdle/startNextOrIdle';
import { failed } from './elements/failed/failed';

export function saveEnded(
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
