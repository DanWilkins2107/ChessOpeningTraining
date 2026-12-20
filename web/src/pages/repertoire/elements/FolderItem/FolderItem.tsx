import { useId, useState } from 'react';
import { FolderPlusIcon, PlusIcon } from '../AddIcons/AddIcons';
import '../AddIcons/AddIcons.css';
import { CreateFolderForm } from '../CreateFolderForm/CreateFolderForm';
import { CreateMoveTreeForm } from '../CreateMoveTreeForm/CreateMoveTreeForm';
import { FolderChildren } from '../FolderChildren/FolderChildren';
import { FolderReveal } from '../FolderReveal/FolderReveal';
import { FolderToggle } from '../FolderToggle/FolderToggle';
import type { RepertoireFolder } from '../RepertoireFolder/RepertoireFolder';
import type { RepertoireMoveTree } from '../RepertoireMoveTree/RepertoireMoveTree';
import './FolderItem.css';

type Naming = 'tree' | 'folder' | null;

export function FolderItem({
  folder: { id, name },
  folders,
  moveTrees,
}: {
  folder: RepertoireFolder;
  folders: RepertoireFolder[];
  moveTrees: RepertoireMoveTree[];
}) {
  const [expanded, setExpanded] = useState(false);
  const [naming, setNaming] = useState<Naming>(null);
  const childrenId = useId();
  const start = (kind: Naming) => {
    setNaming(naming === kind ? null : kind);
    setExpanded(true);
  };
  const close = () => setNaming(null);
  return (
    <li>
      <div className="folder-item-row" data-open={expanded}>
        <FolderToggle
          name={name}
          expanded={expanded}
          controls={childrenId}
          onToggle={() => setExpanded(!expanded)}
        />
        <div className="folder-item-actions">
          <button
            type="button"
            className="add-button add-button-row"
            aria-label={`New move tree in ${name}`}
            title="New move tree"
            aria-expanded={naming === 'tree'}
            onClick={() => start('tree')}
          >
            <PlusIcon />
          </button>
          <button
            type="button"
            className="add-button add-button-row"
            aria-label={`New folder in ${name}`}
            title="New folder"
            aria-expanded={naming === 'folder'}
            onClick={() => start('folder')}
          >
            <FolderPlusIcon />
          </button>
        </div>
      </div>
      <FolderReveal open={expanded}>
        <FolderChildren
          id={childrenId}
          folderId={id}
          folders={folders}
          moveTrees={moveTrees}
          naming={
            naming && (
              <li>
                {naming === 'tree' ? (
                  <CreateMoveTreeForm
                    folderId={id}
                    onCreated={close}
                    onCancel={close}
                  />
                ) : (
                  <CreateFolderForm
                    parentId={id}
                    onCreated={close}
                    onCancel={close}
                  />
                )}
              </li>
            )
          }
        />
      </FolderReveal>
    </li>
  );
}
