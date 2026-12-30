import type { ListedMove } from '../ListedMove/ListedMove';

export type InlineToken =
  | { kind: 'number'; text: string }
  | { kind: 'move'; move: ListedMove }
  | { kind: 'comment'; move: ListedMove }
  | { kind: 'openBracket' }
  | { kind: 'closeBracket' };
