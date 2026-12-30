import { useFolderNaming } from './elements/useFolderNaming/useFolderNaming';
import { useKeepRow } from '../../shared/useKeepRow/useKeepRow';
import type { KeepRows } from '../../shared/KeepRows/KeepRows';
import { useId, useState } from 'react';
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
import { useRowEdit } from '../../shared/useRowEdit/useRowEdit';
import { useSpringOpen } from './elements/useSpringOpen/useSpringOpen';

type FolderItemProps = {
  folder: MoveTreeFolder;
  hidden?: boolean;
  keepRows?: KeepRows;
  folders: MoveTreeFolder[];
  moveTrees: MoveTreeSummary[];
  refetch: () => Promise<unknown>;
};

export function FolderItem(props: FolderItemProps) {
  const { folder, folders, moveTrees, refetch } = props;
  const { id, name, parent_id } = folder;
  const { visibility, edit, creation, rows, classes, showHeader } =
    useFolderState(props);
  const { reveal, expanded, toggleExpanded, showRows } = visibility;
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
  } = creation;
  const { subfolders, trees, setKept } = rows;
  const { rowClass, itemClass } = classes;
  const childrenId = useId();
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
              key={folder.id}
              hidden={!showRows}
              keepRows={setKept}
              folder={folder}
              folders={folders}
              moveTrees={moveTrees}
              refetch={refetch}
            />
          ))}
          {trees.map((moveTree) => (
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

function useChildRows({
  id,
  folders,
  moveTrees,
  showRows,
  keepRows,
  active,
}: Pick<FolderItemProps, 'folders' | 'moveTrees' | 'keepRows'> & {
  id: string;
  showRows: boolean;
  active: boolean;
}) {
  const [kept, setKept] = useState<string[]>([]);
  useKeepRow(id, active || kept.length > 0, keepRows);
  if (!showRows && kept.length === 0)
    return { subfolders: [], trees: [], setKept };
  const include = (childId: string) => showRows || kept.includes(childId);
  const subfolders = folders.filter(
    (folder) => folder.parent_id === id && include(folder.id),
  );
  const trees = moveTrees.filter(
    (tree) => tree.folder_id === id && include(tree.id),
  );
  return { subfolders, trees, setKept };
}

function useFolderState({
  folder,
  hidden = false,
  keepRows,
  folders,
  moveTrees,
}: FolderItemProps) {
  const { id } = folder;
  const visibility = useFolderReveal(hidden);
  const { expanded, setExpanded, showRows } = visibility;
  const edit = useRowEdit();
  const creation = useFolderNaming(
    expanded,
    setExpanded,
    edit.forgetClosedEdit,
  );
  const rows = useChildRows({
    id,
    folders,
    moveTrees,
    showRows,
    keepRows,
    active: expanded || !!edit.editing || !!creation.naming,
  });
  const classes = useFolderDropClasses(id, expanded);
  useSpringOpen(id, expanded, setExpanded);
  const showHeader = !hidden || !!edit.editing;
  return { visibility, edit, creation, rows, classes, showHeader };
}
