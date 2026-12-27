import { useId, useState } from 'react';
import { ConfirmDeleteFolder } from './elements/ConfirmDeleteFolder/ConfirmDeleteFolder';
import { CreateItemForm } from '../../../../shared/CreateItemForm/CreateItemForm';
import { FolderActions } from './elements/FolderActions/FolderActions';
import { FolderChildren } from '../../../../../../../../shared/FolderChildren/FolderChildren';
import { folderContents } from './elements/folderContents/folderContents';
import type { FolderEdit } from './shared/FolderEdit/FolderEdit';
import { RenameFolderForm } from './elements/RenameFolderForm/RenameFolderForm';
import { Reveal } from '../../../../../../../../shared/Reveal/Reveal';
import { FolderToggle } from '../../../../../../../../shared/FolderToggle/FolderToggle';
import { MoveTreeItem } from '../../shared/MoveTreeItem/MoveTreeItem';
import type { NamedItem } from '../../../../shared/NamedItem/NamedItem';
import type { RepertoireFolder } from '../../../../../../../../shared/RepertoireFolder/RepertoireFolder';
import type { RepertoireMoveTree } from '../../../../../../../../shared/RepertoireMoveTree/RepertoireMoveTree';
import { RepertoireRow } from '../../shared/RepertoireRow/RepertoireRow';
import { useFolderDropClasses } from './elements/useFolderDropClasses/useFolderDropClasses';
import { useNameFocus } from './elements/useNameFocus/useNameFocus';
import { useNamingRow } from '../../../../shared/useNamingRow/useNamingRow';
import { useSpringOpen } from './elements/useSpringOpen/useSpringOpen';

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
  const [editing, setEditing] = useState<FolderEdit>();
  const { naming, closed, toggle, close } = useNamingRow();
  const childrenId = useId();
  const nameInput = useNameFocus(expanded);
  const { itemClass, rowClass } = useFolderDropClasses(id, expanded);
  useSpringOpen(id, expanded, setExpanded);

  function toggleNaming(item: NamedItem) {
    // If the folder is closed, its naming row is hidden: show it, don't close it.
    const hidden = !expanded && naming === item;
    if (!hidden) toggle(item);
    setExpanded(true);
    setEditing(undefined);
  }

  async function itemCreated() {
    await refetch();
    close();
  }

  return (
    <li className={itemClass} data-tree-folder={id}>
      <div
        className={rowClass}
        data-tree-row="folder"
        data-tree-id={id}
        data-tree-parent={parent_id}
      >
        {editing === 'rename' ? (
          <RenameFolderForm
            id={id}
            name={name}
            expanded={expanded}
            onRenamed={refetch}
            onClose={() => setEditing('done')}
          />
        ) : editing === 'delete' ? (
          <ConfirmDeleteFolder
            id={id}
            name={name}
            contents={folderContents(id, folders, moveTrees)}
            onDeleted={refetch}
            onClose={() => setEditing('done')}
          />
        ) : (
          <RepertoireRow
            item={{ id, kind: 'folder' }}
            open={expanded}
            actions={
              <FolderActions
                folderName={name}
                naming={expanded ? naming : undefined}
                closed={editing ?? closed}
                onToggle={toggleNaming}
                onEdit={setEditing}
              />
            }
          >
            <FolderToggle
              name={name}
              expanded={expanded}
              controls={childrenId}
              onToggle={() => setExpanded(!expanded)}
            />
          </RepertoireRow>
        )}
      </div>
      <Reveal open={expanded}>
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
              <MoveTreeItem
                key={moveTree.id}
                moveTree={moveTree}
                refetch={refetch}
              />
            ))}
        </FolderChildren>
      </Reveal>
    </li>
  );
}
