import type { MoveNode } from '../../../../../../../../../../../../shared/MoveNode/MoveNode';
import type { InlineToken } from '../InlineToken/InlineToken';
import type { ListedMove } from '../ListedMove/ListedMove';

type MoveRow = { kind: 'row'; number: number } & (
  | { white: ListedMove; black?: ListedMove }
  | { white?: undefined; black: ListedMove }
);

type Variation = {
  node: MoveNode;
  line: string[];
  ply: number;
  depth: number;
};

export type MoveListItem =
  | MoveRow
  | { kind: 'comment'; move: ListedMove }
  | (Variation & { kind: 'rows'; items: MoveListItem[] })
  | (Variation & { kind: 'inline'; tokens: InlineToken[] });
