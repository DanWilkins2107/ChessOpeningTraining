import { useId, useState } from 'react';
import { CreateFolderForm } from '../CreateFolderForm/CreateFolderForm';
import { FolderChildren } from '../FolderChildren/FolderChildren';
import { FolderReveal } from '../FolderReveal/FolderReveal';
import { FolderToggle } from '../FolderToggle/FolderToggle';
import type { RepertoireFolder } from '../RepertoireFolder/RepertoireFolder';
import type { RepertoireMoveTree } from '../RepertoireMoveTree/RepertoireMoveTree';
import './FolderItem.css';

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
  const [naming, setNaming] = useState(false);
  const childrenId = useId();
  return (
    <li>
      <div className="folder-item-row">
        <FolderToggle
          name={name}
          expanded={expanded}
          controls={childrenId}
          onToggle={() => setExpanded(!expanded)}
        />
        <button
          type="button"
          className="folder-item-new-subfolder"
          aria-label={`New folder in ${name}`}
          title="New folder"
          aria-expanded={naming}
          onClick={() => {
            setNaming(!naming);
            setExpanded(true);
          }}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 6.5A2.5 2.5 0 0 1 5.5 4h4l2 2.2h7A2.5 2.5 0 0 1 21 8.7v8.8a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5Z" />
            <path className="folder-item-new-subfolder-plus" d="M12 10v6M9 13h6" />
          </svg>
        </button>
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
                <CreateFolderForm
                  parentId={id}
                  onCreated={() => setNaming(false)}
                  onCancel={() => setNaming(false)}
                />
              </li>
            )
          }
        />
      </FolderReveal>
    </li>
  );
}
