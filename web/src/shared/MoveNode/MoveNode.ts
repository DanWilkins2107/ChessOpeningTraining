export type MoveNode = {
  san: string;
  children: MoveNode[];
  comment?: string;
  confidence?: number;
};
