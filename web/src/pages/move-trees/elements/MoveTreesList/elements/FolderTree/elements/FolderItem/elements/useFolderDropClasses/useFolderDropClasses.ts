import { treeRowClass } from '../../../../shared/treeRowClass/treeRowClass';
import { useTreeDrag } from '../../../../shared/useTreeDrag/useTreeDrag';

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
