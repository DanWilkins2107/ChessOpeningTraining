import { useEffect, useId, useState } from 'react';
import { DragHandle } from '../DragHandle/DragHandle';
import { FolderChildren } from '../FolderChildren/FolderChildren';
import { FolderReveal } from '../FolderReveal/FolderReveal';
import { FolderToggle } from '../FolderToggle/FolderToggle';
import type { RepertoireFolder } from '../RepertoireFolder/RepertoireFolder';
import type { RepertoireMoveTree } from '../RepertoireMoveTree/RepertoireMoveTree';
import { treeRowClass } from '../treeRowClass/treeRowClass';
import { useTreeDrag } from '../useTreeDrag/useTreeDrag';
import './FolderItem.css';

const SPRING_OPEN_MS = 600;

export function FolderItem({
  folder: { id, name, parent_id },
  moveTrees,
}: {
  folder: RepertoireFolder;
  moveTrees: RepertoireMoveTree[];
}) {
  const [expanded, setExpanded] = useState(false);
  const childrenId = useId();
  const treeDrag = useTreeDrag();
  // A move tree held over a closed folder opens it, to drop among its trees.
  const springOpen =
    !expanded &&
    treeDrag.drop?.mode === 'into' &&
    treeDrag.drop.targetId === id;

  useEffect(() => {
    if (!springOpen) return;
    const timer = setTimeout(() => setExpanded(true), SPRING_OPEN_MS);
    return () => clearTimeout(timer);
  }, [springOpen]);

  return (
    <li>
      <div
        className={`folder-item-row ${treeRowClass(id, treeDrag)}`}
        data-tree-row="folder"
        data-tree-id={id}
        data-tree-parent={parent_id}
      >
        <FolderToggle
          name={name}
          expanded={expanded}
          controls={childrenId}
          onToggle={() => setExpanded(!expanded)}
        />
        <DragHandle item={{ id, kind: 'folder' }} />
      </div>
      <FolderReveal open={expanded}>
        <FolderChildren id={childrenId} folderId={id} moveTrees={moveTrees} />
      </FolderReveal>
    </li>
  );
}
