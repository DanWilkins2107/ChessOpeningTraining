import { useFolderTreeRow } from '../../shared/useFolderTreeRow/useFolderTreeRow';
import type { Dispatch, SetStateAction } from 'react';
import { useTreeRows } from '../../../../../../../../shared/useTreeRows/useTreeRows';
import { useFolderNaming } from './elements/useFolderNaming/useFolderNaming';
import { childRows } from './elements/childRows/childRows';
import { useFolderReveal } from './elements/useFolderReveal/useFolderReveal';
import { CreateItemForm } from '../../../../shared/CreateItemForm/CreateItemForm';
import { FolderActions } from './elements/FolderActions/FolderActions';
import { FolderChildren } from '../../../../../../../../shared/FolderChildren/FolderChildren';
import { Reveal } from '../../../../../../../../shared/Reveal/Reveal';
import { FolderEditor } from './elements/FolderEditor/FolderEditor';
import { FolderToggle } from '../../../../../../../../shared/FolderToggle/FolderToggle';
import { MoveTreeItem } from '../../shared/MoveTreeItem/MoveTreeItem';
import type { MoveTreeFolder } from '../../../../../../../../shared/MoveTreeFolder/MoveTreeFolder';
import type { MoveTreeSummary } from '../../../../../../../../shared/MoveTreeSummary/MoveTreeSummary';
import { FolderTreeRow } from '../../shared/FolderTreeRow/FolderTreeRow';
import { useFolderDropClasses } from './elements/useFolderDropClasses/useFolderDropClasses';
import { useSpringOpen } from './elements/useSpringOpen/useSpringOpen';

type FolderItemProps = {
  folder: MoveTreeFolder;
  batches?: {
    initialIds: ReadonlySet<string>;
    // By folder ID.
    limits: Record<string, number>;
    setLimits: Dispatch<SetStateAction<Record<string, number>>>;
  };
  hidden?: boolean;
  folders: MoveTreeFolder[];
  moveTrees: MoveTreeSummary[];
  refetch: () => Promise<unknown>;
};

export function FolderItem(props: FolderItemProps) {
  const { folder, folders, moveTrees, refetch, batches } = props;
  const { id, name, parent_id } = folder;
  const folderRow = useFolderTreeRow(id);
  const { expanded, setExpanded, edit, keptIds } = folderRow;
  const { childrenId, reveal, toggleExpanded, showRows } = useFolderReveal(
    !!props.hidden,
    expanded,
    setExpanded,
  );
  const folderActions = useFolderNaming(folderRow);
  const rows = childRows({ id, folders, moveTrees, showRows, keptIds });
  const showHeader = [!props.hidden, edit.editing].some(Boolean);
  useSpringOpen(id, expanded, setExpanded);
  const { editing, editJustClosed, startEdit, closeEdit } = edit;
  const {
    naming,
    itemInRow,
    itemInModal,
    closed,
    nameInput,
    openNaming,
    closeNaming,
    toggleNaming,
  } = folderActions;
  const { subfolders, trees } = rows;
  const { rowClass, itemClass } = useFolderDropClasses(id, expanded);

  const treeRows = useTreeRows(
    trees,
    (moveTree) => (
      <MoveTreeItem key={moveTree.id} moveTree={moveTree} refetch={refetch} />
    ),
    { ...batches, id },
  );

  async function itemCreated() {
    await refetch();
    closeNaming();
  }
  const form = itemInRow && (
    <li>
      <CreateItemForm
        item={itemInRow}
        nameRef={nameInput}
        parentFolder={{ id, name }}
        onCreated={itemCreated}
        onCancel={closeNaming}
      />
    </li>
  );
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

  const header = (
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
  );

  return (
    <li className={itemClass} data-tree-folder={id}>
      {showHeader && header}
      <Reveal ref={reveal} open={expanded}>
        <FolderChildren showEmpty={showRows} id={childrenId} folderId={id}>
          {form}
          {subfolders.map((folder) => (
            <FolderItem
              batches={batches}
              key={folder.id}
              hidden={!showRows}
              folder={folder}
              folders={folders}
              moveTrees={moveTrees}
              refetch={refetch}
            />
          ))}
          {treeRows}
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
