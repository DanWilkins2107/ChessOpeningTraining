import type { SaveResult } from '../SaveResult/SaveResult';

export type NewTreeDialogControls = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  // Removes the last move of each line, and every move after it, and says how
  // saving that went.
  onRemoveFromLastMoveOf: (lines: string[][]) => Promise<SaveResult>;
};
