import type { MoveNode } from '../../../../../../../../../../../../../../shared/MoveNode/MoveNode';
import type { SaveLock } from '../../../../../../shared/SaveLock/SaveLock';

export type AutosaveEvent =
  | { type: 'edited'; moves: MoveNode[]; delay: number }
  | { type: 'timerCancelled' }
  | { type: 'saveRequested'; moves: MoveNode[]; overwrites: boolean }
  // The save worked, or only an edit can fix it.
  | { type: 'finished' }
  // Without a delay, the save isn't retried.
  | { type: 'failed'; retryDelay?: number }
  | { type: 'locked'; reason: SaveLock['reason'] }
  | { type: 'reverted' };
