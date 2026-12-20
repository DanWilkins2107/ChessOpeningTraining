export type MoveNode = {
  san: string;
  children: MoveNode[];
  confidence?: number;
};
