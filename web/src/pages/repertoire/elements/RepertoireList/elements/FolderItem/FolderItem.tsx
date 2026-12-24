import { useId, useState } from 'react';
import { FolderChildren } from './elements/FolderChildren/FolderChildren';
import { FolderReveal } from './elements/FolderReveal/FolderReveal';
import { FolderToggle } from './elements/FolderToggle/FolderToggle';
import type { RepertoireFolder } from '../../shared/RepertoireFolder/RepertoireFolder';
import type { RepertoireMoveTree } from '../../shared/RepertoireMoveTree/RepertoireMoveTree';

export function FolderItem({
  folder: { name },
  moveTrees,
}: {
  folder: RepertoireFolder;
  moveTrees: RepertoireMoveTree[];
}) {
  const [expanded, setExpanded] = useState(false);
  const childrenId = useId();
  return (
    <li>
      <FolderToggle
        name={name}
        expanded={expanded}
        controls={childrenId}
        onToggle={() => setExpanded(!expanded)}
      />
      <FolderReveal open={expanded}>
        <FolderChildren id={childrenId} moveTrees={moveTrees} />
      </FolderReveal>
    </li>
  );
}
