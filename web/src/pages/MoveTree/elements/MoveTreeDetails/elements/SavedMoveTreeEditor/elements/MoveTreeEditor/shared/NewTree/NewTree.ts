export type NewTree = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  // Removes the last move of the line, and every move after it. Says whether
  // that has been saved.
  onRemoveLine: (line: string[]) => Promise<boolean>;
};
