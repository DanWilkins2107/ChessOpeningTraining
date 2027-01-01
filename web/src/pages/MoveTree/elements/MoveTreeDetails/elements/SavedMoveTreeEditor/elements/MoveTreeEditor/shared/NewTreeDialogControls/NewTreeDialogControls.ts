import type { SaveResult } from '../SaveResult/SaveResult';

export type NewTreeDialogControls = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onRemoveFromLastMoveOf: (lines: string[][]) => Promise<SaveResult>;
};
