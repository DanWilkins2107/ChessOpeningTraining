import { useId, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { CreateItemForm } from './elements/CreateItemForm/CreateItemForm';
import { FolderActions } from './elements/FolderActions/FolderActions';
import { FolderChildren } from './elements/FolderChildren/FolderChildren';
import { FolderReveal } from './elements/FolderReveal/FolderReveal';
import { FolderToggle } from './elements/FolderToggle/FolderToggle';
import { MoveTreeItem } from '../../shared/MoveTreeItem/MoveTreeItem';
import type { NamedItem } from '../../shared/NamedItem/NamedItem';
import type { RepertoireFolder } from '../../shared/RepertoireFolder/RepertoireFolder';
import type { RepertoireMoveTree } from '../../shared/RepertoireMoveTree/RepertoireMoveTree';
import { useNamingRow } from '../../shared/useNamingRow/useNamingRow';
import './FolderItem.css';

type FolderItemProps = {
  folder: RepertoireFolder;
  folders: RepertoireFolder[];
  moveTrees: RepertoireMoveTree[];
  refetch: () => Promise<unknown>;
};

export function FolderItem({
  folder: { id, name },
  folders,
  moveTrees,
  refetch,
}: FolderItemProps) {
  const [expanded, setExpanded] = useState(false);
  const { naming, closed, toggle, close } = useNamingRow();
  const childrenId = useId();
  const nameInput = useRef<HTMLInputElement>(null);

  function toggleNaming(item: NamedItem) {
    // A naming row left open in a closed folder is shown again, not closed.
    // Its input can only take focus once the folder has opened.
    flushSync(() => {
      if (expanded || naming !== item) toggle(item);
      setExpanded(true);
    });
    nameInput.current?.focus();
  }

  async function itemCreated(item: NamedItem) {
    await refetch();
    close(item);
  }

  return (
    <li>
      <div
        className={
          expanded ? 'folder-item-row folder-item-row-open' : 'folder-item-row'
        }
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
      </div>
      <FolderReveal open={expanded}>
        <FolderChildren id={childrenId}>
          {naming && (
            <li>
              <CreateItemForm
                item={naming}
                folderId={id}
                nameRef={nameInput}
                onCreated={() => itemCreated(naming)}
                onCancel={() => close(naming)}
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
