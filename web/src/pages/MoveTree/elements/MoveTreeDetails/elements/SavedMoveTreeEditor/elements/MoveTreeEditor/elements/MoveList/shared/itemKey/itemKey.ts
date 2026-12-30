import type { MoveListItem } from '../MoveListItem/MoveListItem';
import { lineKey } from '../lineKey/lineKey';

export function itemKey(item: MoveListItem) {
  if (item.kind === 'row')
    return `row:${lineKey((item.white ?? item.black).line)}`;
  if (item.kind === 'comment') return `comment:${lineKey(item.move.line)}`;
  return `variation:${lineKey(item.line)}`;
}
