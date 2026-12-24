import { treeRowClass } from '../../../../shared/treeRowClass/treeRowClass';
import { useTreeDrag } from '../../../../shared/useTreeDrag/useTreeDrag';

// The classes marking where a drag would land around a folder. Dropped after an
// open folder, an item lands below its contents, so the whole item is marked.
export function useFolderDropClasses(folderId: string, expanded: boolean) {
  const { drag, drop } = useTreeDrag();
  const belowContents =
    expanded && drop?.mode === 'after' && drop.targetId === folderId;

  return belowContents
    ? {
        itemClass: 'tree-drop-after',
        rowClass: treeRowClass(folderId, { drag, drop: null }),
      }
    : {
        itemClass: undefined,
        rowClass: treeRowClass(folderId, { drag, drop }),
      };
}
