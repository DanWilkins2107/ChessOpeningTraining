import { useId, useState } from 'react';
import { FolderChildren } from '../../../../../../shared/FolderChildren/FolderChildren';
import { FolderReveal } from '../../../../../../shared/FolderReveal/FolderReveal';
import { FolderToggle } from '../../../../../../shared/FolderToggle/FolderToggle';
import type { RepertoireFolder } from '../../../../../../shared/RepertoireFolder/RepertoireFolder';
import type { RepertoireMoveTree } from '../../../../../../shared/RepertoireMoveTree/RepertoireMoveTree';
import { Tick } from '../../shared/Tick/Tick';
import { TreeOption } from '../../shared/TreeOption/TreeOption';
import { treesInFolder } from './elements/treesInFolder/treesInFolder';
import './FolderOption.css';

export function FolderOption({
  folder: { id: folderId, name },
  folders,
  moveTrees,
  chosen,
  onToggle,
}: {
  folder: RepertoireFolder;
  folders: RepertoireFolder[];
  moveTrees: RepertoireMoveTree[];
  chosen: ReadonlySet<string>;
  onToggle: (moveTrees: RepertoireMoveTree[]) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const childrenId = useId();
  const inside = treesInFolder(folderId, folders, moveTrees);
  const count = inside.filter(({ id }) => chosen.has(id)).length;
  const partial = count > 0 && count < inside.length;
  const progress = `${count} of ${inside.length}`;

  return (
    <li>
      <div className="folder-option">
        <FolderToggle
          name={name}
          expanded={expanded}
          controls={childrenId}
          onToggle={() => setExpanded(!expanded)}
        />
        <label className="folder-option-tick">
          {partial && <span className="folder-option-count">{progress}</span>}
          <Tick
            label={`All of ${name}${partial ? `, ${progress} chosen` : ''}`}
            checked={count > 0 && !partial}
            partial={partial}
            disabled={inside.length === 0}
            onChange={() => onToggle(inside)}
          />
        </label>
      </div>
      <FolderReveal open={expanded}>
        <FolderChildren id={childrenId} folderId={folderId}>
          {folders
            .filter(({ parent_id }) => parent_id === folderId)
            .map((folder) => (
              <FolderOption
                key={folder.id}
                folder={folder}
                folders={folders}
                moveTrees={moveTrees}
                chosen={chosen}
                onToggle={onToggle}
              />
            ))}
          {moveTrees
            .filter(({ folder_id }) => folder_id === folderId)
            .map((moveTree) => (
              <TreeOption
                key={moveTree.id}
                moveTree={moveTree}
                chosen={chosen}
                onToggle={onToggle}
              />
            ))}
        </FolderChildren>
      </FolderReveal>
    </li>
  );
}
