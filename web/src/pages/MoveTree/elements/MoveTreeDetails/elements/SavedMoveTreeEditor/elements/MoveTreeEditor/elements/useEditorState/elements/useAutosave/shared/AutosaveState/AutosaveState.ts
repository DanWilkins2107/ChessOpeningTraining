import type { MoveNode } from '../../../../../../../../../../../../../../shared/MoveNode/MoveNode';
import type { SaveLock } from '../../../../../../shared/SaveLock/SaveLock';

type Timer = { moves: MoveNode[]; delay: number };

export type AutosaveState =
  | { status: 'idle' }
  // After an edit, or before a retry.
  | { status: 'waiting'; timer: Timer }
  | {
      status: 'saving';
      moves: MoveNode[];
      // A newer edit, still waiting out its delay or ready to send.
      next?:
        | { status: 'waiting'; timer: Timer }
        | { status: 'queued'; moves: MoveNode[] };
    }
  | { status: 'locked'; reason: SaveLock['reason'] }
  // The user chose to retry or overwrite.
  | {
      status: 'lockedAndSaving';
      reason: SaveLock['reason'];
      moves: MoveNode[];
      queued?: MoveNode[];
    };
