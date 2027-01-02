import { expect, it } from 'vitest';
import { move } from '../../../../../../../../../../../../../../tests-shared/moveNode';
import type { AutosaveEvent } from '../../shared/AutosaveEvent/AutosaveEvent';
import type { AutosaveState } from '../../shared/AutosaveState/AutosaveState';
import { nextAutosaveState } from './nextAutosaveState';

const OLDEST = [move('d4')];
const NEWER = [move('e4')];
const NEWEST = [move('c4')];
const TIMER = { moves: NEWER, delay: 1000 };
const NEW_TIMER = { moves: NEWEST, delay: 1000 };

const IDLE: AutosaveState = { status: 'idle' };
const WAITING: AutosaveState = { status: 'waiting', timer: TIMER };
const SAVING: AutosaveState = { status: 'saving', moves: OLDEST };
const SAVING_THEN_WAITING: AutosaveState = {
  ...SAVING,
  next: { status: 'waiting', timer: TIMER },
};
const SAVING_THEN_QUEUED: AutosaveState = {
  ...SAVING,
  next: { status: 'queued', moves: NEWER },
};
const LOCKED_BY_FAILURE: AutosaveState = { status: 'locked', reason: 'failed' };
const LOCKED_BY_CONFLICT: AutosaveState = {
  status: 'locked',
  reason: 'conflict',
};
const RETRYING: AutosaveState = {
  status: 'lockedAndSaving',
  reason: 'failed',
  moves: OLDEST,
};
const RETRYING_THEN_QUEUED: AutosaveState = { ...RETRYING, queued: NEWER };
const OVERWRITING: AutosaveState = { ...RETRYING, reason: 'conflict' };

const EDITED: AutosaveEvent = { type: 'edited', ...NEW_TIMER };
const CANCELLED: AutosaveEvent = { type: 'timerCancelled' };
const SAVE_REQUESTED: AutosaveEvent = {
  type: 'saveRequested',
  moves: NEWEST,
  overwrites: false,
};
const OVERWRITE_REQUESTED: AutosaveEvent = {
  type: 'saveRequested',
  moves: NEWEST,
  overwrites: true,
};
const FINISHED: AutosaveEvent = { type: 'finished' };
const FAILED_FOR_NOW: AutosaveEvent = { type: 'failed', retryDelay: 4000 };
const FAILED_WITHOUT_RETRY: AutosaveEvent = { type: 'failed' };
const CONFLICT_FOUND: AutosaveEvent = { type: 'locked', reason: 'conflict' };
const REVERTED: AutosaveEvent = { type: 'reverted' };

const WAITING_FOR_NEWEST = { status: 'waiting', timer: NEW_TIMER };
const SAVING_NEWER = { status: 'saving', moves: NEWER };
const SAVING_NEWEST = { status: 'saving', moves: NEWEST };
const NEWEST_QUEUED = { status: 'queued', moves: NEWEST };

it.each<[string, AutosaveState, AutosaveEvent, object]>([
  ['an edit starts the timer', IDLE, EDITED, WAITING_FOR_NEWEST],
  ['an edit restarts the timer', WAITING, EDITED, WAITING_FOR_NEWEST],
  [
    'an edit during a save replaces the queued one',
    SAVING_THEN_QUEUED,
    EDITED,
    { ...SAVING, next: WAITING_FOR_NEWEST },
  ],
  [
    'an edit while locked starts no timer',
    LOCKED_BY_FAILURE,
    EDITED,
    LOCKED_BY_FAILURE,
  ],
  ['an edit during a retry starts no timer', RETRYING, EDITED, RETRYING],

  ['cancelling stops the timer', WAITING, CANCELLED, IDLE],
  [
    'cancelling stops the timer during a save',
    SAVING_THEN_WAITING,
    CANCELLED,
    SAVING,
  ],
  [
    'cancelling keeps a queued save',
    SAVING_THEN_QUEUED,
    CANCELLED,
    SAVING_THEN_QUEUED,
  ],
  [
    'cancelling keeps the lock',
    LOCKED_BY_FAILURE,
    CANCELLED,
    LOCKED_BY_FAILURE,
  ],

  ['sending starts a save', IDLE, SAVE_REQUESTED, SAVING_NEWEST],
  ['sending replaces the timer', WAITING, SAVE_REQUESTED, SAVING_NEWEST],
  [
    'sending during a save queues',
    SAVING_THEN_WAITING,
    SAVE_REQUESTED,
    { ...SAVING, next: NEWEST_QUEUED },
  ],
  [
    'sending while locked retries',
    LOCKED_BY_FAILURE,
    SAVE_REQUESTED,
    { ...RETRYING, moves: NEWEST },
  ],
  [
    'sending during a retry queues',
    RETRYING_THEN_QUEUED,
    SAVE_REQUESTED,
    { ...RETRYING, queued: NEWEST },
  ],
  [
    'overwriting after a conflict saves',
    LOCKED_BY_CONFLICT,
    OVERWRITE_REQUESTED,
    { ...OVERWRITING, moves: NEWEST },
  ],
  [
    'overwriting during an overwrite queues',
    OVERWRITING,
    OVERWRITE_REQUESTED,
    { ...OVERWRITING, queued: NEWEST },
  ],
  [
    'overwriting during a save queues',
    SAVING,
    OVERWRITE_REQUESTED,
    { ...OVERWRITING, queued: NEWEST },
  ],

  ['finishing with nothing next is idle', SAVING, FINISHED, IDLE],
  [
    'finishing leaves a newer edit waiting',
    SAVING_THEN_WAITING,
    FINISHED,
    WAITING,
  ],
  [
    'finishing sends the queued save',
    SAVING_THEN_QUEUED,
    FINISHED,
    SAVING_NEWER,
  ],
  ['finishing a retry unlocks', RETRYING, FINISHED, IDLE],
  [
    'finishing a retry unlocks and sends the queued save',
    RETRYING_THEN_QUEUED,
    FINISHED,
    SAVING_NEWER,
  ],
  [
    'finishing with no save running changes nothing',
    WAITING,
    FINISHED,
    WAITING,
  ],

  [
    'failing waits to retry',
    SAVING,
    FAILED_FOR_NOW,
    { status: 'waiting', timer: { moves: OLDEST, delay: 4000 } },
  ],
  ['failing without a retry is idle', SAVING, FAILED_WITHOUT_RETRY, IDLE],
  [
    'failing leaves a newer edit waiting',
    SAVING_THEN_WAITING,
    FAILED_FOR_NOW,
    WAITING,
  ],
  [
    'failing sends the queued save',
    SAVING_THEN_QUEUED,
    FAILED_FOR_NOW,
    SAVING_NEWER,
  ],
  [
    'failing a retry locks again, dropping the queued save',
    RETRYING_THEN_QUEUED,
    FAILED_FOR_NOW,
    LOCKED_BY_FAILURE,
  ],
  [
    'failing an overwrite locks as failed',
    OVERWRITING,
    FAILED_FOR_NOW,
    LOCKED_BY_FAILURE,
  ],

  [
    'locking drops the timer',
    SAVING_THEN_WAITING,
    CONFLICT_FOUND,
    LOCKED_BY_CONFLICT,
  ],
  [
    'locking drops the queued save',
    SAVING_THEN_QUEUED,
    CONFLICT_FOUND,
    LOCKED_BY_CONFLICT,
  ],

  ['reverting unlocks', LOCKED_BY_CONFLICT, REVERTED, IDLE],
  [
    'reverting during a retry keeps both saves',
    RETRYING_THEN_QUEUED,
    REVERTED,
    SAVING_THEN_QUEUED,
  ],
  ['reverting while unlocked changes nothing', WAITING, REVERTED, WAITING],
])('%s', (_, state, event, expected) => {
  expect(nextAutosaveState(state, event)).toEqual(expected);
});
