import { useEffect, useId, useState } from 'react';
import { FolderChildren } from '../FolderChildren/FolderChildren';
import { FolderReveal } from '../FolderReveal/FolderReveal';
import { FolderToggle } from '../FolderToggle/FolderToggle';
import type { RepertoireFolder } from '../RepertoireFolder/RepertoireFolder';
import type { RepertoireMoveTree } from '../RepertoireMoveTree/RepertoireMoveTree';
import { DragHandle, dropClass, useTreeDrag } from '../TreeDrag/TreeDrag';

export function FolderItem({
  folder: { id, name, parent_id },
  moveTrees,
}: {
  folder: RepertoireFolder;
  moveTrees: RepertoireMoveTree[];
}) {
  const [expanded, setExpanded] = useState(false);
  const childrenId = useId();
  const { drag, drop } = useTreeDrag();
  const hoveringInto = drop?.mode === 'into' && drop.targetId === id;

  // Hovering a dragged move tree over a closed folder opens it.
  useEffect(() => {
    if (!hoveringInto || expanded) return;
    const timer = setTimeout(() => setExpanded(true), 600);
    return () => clearTimeout(timer);
  }, [hoveringInto, expanded]);

  return (
    <li className={drag?.id === id ? 'tree-drag-source' : undefined}>
      <div
        className={`folder-item-row${dropClass(drop, id)}`}
        data-drag-row
        data-kind="folder"
        data-id={id}
        data-parent={parent_id ?? ''}
      >
        <FolderToggle
          name={name}
          expanded={expanded}
          controls={childrenId}
          onToggle={() => setExpanded(!expanded)}
        />
        <DragHandle id={id} kind="folder" name={name} />
      </div>
      <FolderReveal open={expanded}>
        <FolderChildren id={childrenId} folderId={id} moveTrees={moveTrees} />
      </FolderReveal>
    </li>
  );
}
