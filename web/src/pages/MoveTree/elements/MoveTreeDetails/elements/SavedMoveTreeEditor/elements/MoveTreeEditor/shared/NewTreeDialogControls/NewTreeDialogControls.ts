import type { SaveResult } from '../SaveResult/SaveResult';

export type NewTreeDialogControls = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  // Removes the last move of the line, and every move after it, and says how
  // saving that went.
  onRemoveLine: (line: string[]) => Promise<SaveResult>;
};
