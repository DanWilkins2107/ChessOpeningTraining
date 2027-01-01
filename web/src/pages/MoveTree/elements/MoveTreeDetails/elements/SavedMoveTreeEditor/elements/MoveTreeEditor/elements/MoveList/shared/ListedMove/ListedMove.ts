// label names the move with its number, "2. Nf3" or "1... c5", for screen
// readers.
export type ListedMove = {
  san: string;
  line: string[];
  label: string;
  comment?: string;
};
