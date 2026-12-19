import { useId, useState } from 'react';
import { FolderChildren } from '../FolderChildren/FolderChildren';
import { FolderReveal } from '../FolderReveal/FolderReveal';
import { FolderToggle } from '../FolderToggle/FolderToggle';
import type { RepertoireFolder } from '../RepertoireFolder/RepertoireFolder';
import type { RepertoireMoveTree } from '../RepertoireMoveTree/RepertoireMoveTree';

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
