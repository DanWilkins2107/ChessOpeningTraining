import { TreeBatch } from '../../../../../../shared/TreeBatch';
import { useId, useState } from 'react';
import { FolderChildren } from '../../../../../../shared/FolderChildren/FolderChildren';
import { Reveal } from '../../../../../../shared/Reveal/Reveal';
import { FolderToggle } from '../../../../../../shared/FolderToggle/FolderToggle';
import type { MoveTreeFolder } from '../../../../../../shared/MoveTreeFolder/MoveTreeFolder';
import type { MoveTreeSummary } from '../../../../../../shared/MoveTreeSummary/MoveTreeSummary';
import type { LearnedPercents } from '../../shared/LearnedPercents/LearnedPercents';
import { Tick } from '../../shared/Tick/Tick';
import { TreeOption } from '../../shared/TreeOption/TreeOption';
import { treesInFolder } from './elements/treesInFolder/treesInFolder';
import './FolderOption.css';

export function FolderOption({
  folder: { id: folderId, name },
  folders,
  moveTrees,
  learnedPercents,
  chosen,
  onToggle,
}: {
  folder: MoveTreeFolder;
  folders: MoveTreeFolder[];
  moveTrees: MoveTreeSummary[];
  learnedPercents: LearnedPercents;
  chosen: ReadonlySet<string>;
  onToggle: (moveTrees: MoveTreeSummary[]) => void;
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
      <Reveal open={expanded}>
        <FolderChildren id={childrenId} folderId={folderId}>
          {folders
            .filter(({ parent_id }) => parent_id === folderId)
            .map((folder) => (
              <FolderOption
                key={folder.id}
                folder={folder}
                folders={folders}
                moveTrees={moveTrees}
                learnedPercents={learnedPercents}
                chosen={chosen}
                onToggle={onToggle}
              />
            ))}
          <TreeBatch trees={moveTrees
            .filter(({ folder_id }) => folder_id === folderId)}>{(moveTree) => (
              <TreeOption
                key={moveTree.id}
                moveTree={moveTree}
                learnedPercents={learnedPercents}
                chosen={chosen}
                onToggle={onToggle}
              />
            )}</TreeBatch>
        </FolderChildren>
      </Reveal>
    </li>
  );
}
