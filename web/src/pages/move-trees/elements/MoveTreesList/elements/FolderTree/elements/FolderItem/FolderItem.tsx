import { useKeepRow } from '../../shared/useKeepRow/useKeepRow';
import type { KeepRows } from '../../shared/useKeepRow/useKeepRow';
import { useId, useState } from 'react';
import { useFolderReveal } from './elements/useFolderReveal/useFolderReveal';
import { CreateItemForm } from '../../../../shared/CreateItemForm/CreateItemForm';
import { FolderActions } from './elements/FolderActions/FolderActions';
import { FolderChildren } from '../../../../../../../../shared/FolderChildren/FolderChildren';
import { Reveal } from '../../../../../../../../shared/Reveal/Reveal';
import { FolderEditor } from './elements/FolderEditor/FolderEditor';
import { FolderToggle } from '../../../../../../../../shared/FolderToggle/FolderToggle';
import { MoveTreeItem } from '../../shared/MoveTreeItem/MoveTreeItem';
import type { NamedItem } from '../../../../shared/NamedItem/NamedItem';
import type { MoveTreeFolder } from '../../../../../../../../shared/MoveTreeFolder/MoveTreeFolder';
import type { MoveTreeSummary } from '../../../../../../../../shared/MoveTreeSummary/MoveTreeSummary';
import { FolderTreeRow } from '../../shared/FolderTreeRow/FolderTreeRow';
import { useFolderDropClasses } from './elements/useFolderDropClasses/useFolderDropClasses';
import { useRowEdit } from '../../shared/useRowEdit/useRowEdit';
import { useNameFocus } from './elements/useNameFocus/useNameFocus';
import { useNamingRow } from '../../../../shared/useNamingRow/useNamingRow';
import { useSpringOpen } from './elements/useSpringOpen/useSpringOpen';

type FolderItemProps = {
  folder: MoveTreeFolder;
  hidden?: boolean;
  keepRows?: KeepRows;
  folders: MoveTreeFolder[];
  moveTrees: MoveTreeSummary[];
  refetch: () => Promise<unknown>;
};

export function FolderItem({
  folder,
  hidden = false,
  keepRows,
  folders,
  moveTrees,
  refetch,
}: FolderItemProps) {
  const { id, name, parent_id } = folder;
  const { reveal, expanded, setExpanded, toggleExpanded, closing } =
    useFolderReveal();
  const { editing, editJustClosed, startEdit, closeEdit, forgetClosedEdit } =
    useRowEdit();
  const { naming, itemInRow, itemInModal, closed, toggle, close } =
    useNamingRow();
  const [kept, setKept] = useState<string[]>([]);
  useKeepRow(
    id,
    expanded || !!editing || !!naming || kept.length > 0,
    keepRows,
  );
  const showRows = !hidden && (expanded || closing);
  const childrenId = useId();
  const nameInput = useNameFocus(expanded);
  const { itemClass, rowClass } = useFolderDropClasses(id, expanded);
  useSpringOpen(id, expanded, setExpanded);

  function openNaming(item: NamedItem) {
    // Already open, or hidden in a closed folder: keep the name typed so far.
    if (naming === item) nameInput.current?.focus();
    else toggle(item);
    setExpanded(true);
    forgetClosedEdit();
  }

  function closeNaming() {
    close();
    forgetClosedEdit();
  }

  function toggleNaming(item: NamedItem) {
    if (expanded && naming === item) closeNaming();
    else openNaming(item);
  }

  async function itemCreated() {
    await refetch();
    closeNaming();
  }

  const row = (
    <FolderTreeRow
      item={{ id, kind: 'folder' }}
      open={expanded}
      actions={
        <FolderActions
          folderName={name}
          expanded={expanded}
          naming={naming}
          closed={closed}
          editJustClosed={editJustClosed}
          onToggle={toggleNaming}
          onOpenNaming={openNaming}
          onEdit={startEdit}
        />
      }
    >
      <FolderToggle
        name={name}
        expanded={expanded}
        controls={childrenId}
        onToggle={toggleExpanded}
      />
    </FolderTreeRow>
  );

  return (
    <li className={itemClass} data-tree-folder={id}>
      {(!hidden || editing) && (
        <div
          className={rowClass}
          data-tree-row="folder"
          data-tree-id={id}
          data-tree-parent={parent_id}
        >
          <FolderEditor
            editing={editing}
            folder={folder}
            folders={folders}
            moveTrees={moveTrees}
            expanded={expanded}
            onRenamedOrDeleted={refetch}
            onClose={closeEdit}
          >
            {row}
          </FolderEditor>
        </div>
      )}
      <Reveal ref={reveal} open={expanded}>
        <FolderChildren showEmpty={showRows} id={childrenId} folderId={id}>
          {itemInRow && (
            <li>
              <CreateItemForm
                item={itemInRow}
                nameRef={nameInput}
                parentFolder={{ id, name }}
                onCreated={itemCreated}
                onCancel={closeNaming}
              />
            </li>
          )}
          {(showRows || kept.length > 0) &&
            folders
              .filter(
                (folder) =>
                  folder.parent_id === id &&
                  (showRows || kept.includes(folder.id)),
              )
              .map((folder) => (
                <FolderItem
                  key={folder.id}
                  hidden={!showRows}
                  keepRows={setKept}
                  folder={folder}
                  folders={folders}
                  moveTrees={moveTrees}
                  refetch={refetch}
                />
              ))}
          {(showRows || kept.length > 0) &&
            moveTrees
              .filter(
                (moveTree) =>
                  moveTree.folder_id === id &&
                  (showRows || kept.includes(moveTree.id)),
              )
              .map((moveTree) => (
                <MoveTreeItem
                  key={moveTree.id}
                  keepRows={setKept}
                  moveTree={moveTree}
                  refetch={refetch}
                />
              ))}
        </FolderChildren>
      </Reveal>
      <CreateItemForm
        item={itemInModal}
        modal
        parentFolder={{ id, name }}
        onCreated={itemCreated}
        onCancel={closeNaming}
      />
    </li>
  );
}
