import { useId, useState } from 'react';
import { CreateItemForm } from '../../../../shared/CreateItemForm/CreateItemForm';
import { DragHandle } from '../../shared/DragHandle/DragHandle';
import { FolderActions } from './elements/FolderActions/FolderActions';
import { FolderChildren } from './elements/FolderChildren/FolderChildren';
import { FolderReveal } from './elements/FolderReveal/FolderReveal';
import { FolderToggle } from './elements/FolderToggle/FolderToggle';
import { MoveTreeItem } from '../../shared/MoveTreeItem/MoveTreeItem';
import type { NamedItem } from '../../../../shared/NamedItem/NamedItem';
import type { RepertoireFolder } from '../../../../shared/RepertoireFolder/RepertoireFolder';
import type { RepertoireMoveTree } from '../../../../shared/RepertoireMoveTree/RepertoireMoveTree';
import { treeRowClass } from '../../shared/treeRowClass/treeRowClass';
import { useNameFocus } from './elements/useNameFocus/useNameFocus';
import { useNamingRow } from '../../../../shared/useNamingRow/useNamingRow';
import { useSpringOpen } from './elements/useSpringOpen/useSpringOpen';
import { useTreeDrag } from '../../shared/useTreeDrag/useTreeDrag';
import './FolderItem.css';

type FolderItemProps = {
  folder: RepertoireFolder;
  folders: RepertoireFolder[];
  moveTrees: RepertoireMoveTree[];
  refetch: () => Promise<unknown>;
};

export function FolderItem({
  folder: { id, name, parent_id },
  folders,
  moveTrees,
  refetch,
}: FolderItemProps) {
  const [expanded, setExpanded] = useState(false);
  const { naming, closed, toggle, close } = useNamingRow();
  const childrenId = useId();
  const nameInput = useNameFocus(expanded);
  const treeDrag = useTreeDrag();
  useSpringOpen(id, expanded, setExpanded);
  // A folder dropped after an open one lands below its contents, not its row.
  const dropBelowContents =
    expanded &&
    treeDrag.drop?.mode === 'after' &&
    treeDrag.drop.targetId === id;
  const rowDrag = dropBelowContents ? { ...treeDrag, drop: null } : treeDrag;

  function toggleNaming(item: NamedItem) {
    // If the folder is closed, its naming row is hidden: show it, don't close it.
    const hidden = !expanded && naming === item;
    if (!hidden) toggle(item);
    setExpanded(true);
  }

  async function itemCreated() {
    await refetch();
    close();
  }

  return (
    <li
      className={dropBelowContents ? 'tree-drop-after' : undefined}
      data-tree-folder={id}
    >
      <div
        className={`folder-item-row ${treeRowClass(id, rowDrag)}`}
        data-open={expanded}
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
        <div className="folder-item-actions">
          <FolderActions
            folderName={name}
            naming={expanded ? naming : undefined}
            closed={closed}
            onToggle={toggleNaming}
          />
        </div>
        <DragHandle item={{ id, kind: 'folder' }} />
      </div>
      <FolderReveal open={expanded}>
        <FolderChildren id={childrenId} folderId={id}>
          {naming && (
            <li>
              <CreateItemForm
                item={naming}
                folderId={id}
                nameRef={nameInput}
                onCreated={itemCreated}
                onCancel={close}
              />
            </li>
          )}
          {folders
            .filter((folder) => folder.parent_id === id)
            .map((folder) => (
              <FolderItem
                key={folder.id}
                folder={folder}
                folders={folders}
                moveTrees={moveTrees}
                refetch={refetch}
              />
            ))}
          {moveTrees
            .filter((moveTree) => moveTree.folder_id === id)
            .map((moveTree) => (
              <MoveTreeItem key={moveTree.id} moveTree={moveTree} />
            ))}
        </FolderChildren>
      </FolderReveal>
    </li>
  );
}
