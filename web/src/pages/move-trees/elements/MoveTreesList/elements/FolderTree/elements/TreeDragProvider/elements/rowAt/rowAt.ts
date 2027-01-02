import type { TreeDrag } from '../../../../shared/TreeDrag/TreeDrag';
import { readRow } from './elements/readRow/readRow';

export function rowAt(x: number, y: number, drag: TreeDrag) {
  const element = document
    .elementFromPoint(x, y)
    ?.closest<HTMLElement>('[data-tree-row]');
  if (!element) return null;
  const rect = element.getBoundingClientRect();
  return {
    row: readRow(element),
    upperHalf: y < rect.top + rect.height / 2,
    // A folder can't land among its own contents.
    inDragged: element.closest(`[data-tree-folder="${drag.id}"]`) !== null,
  };
}
