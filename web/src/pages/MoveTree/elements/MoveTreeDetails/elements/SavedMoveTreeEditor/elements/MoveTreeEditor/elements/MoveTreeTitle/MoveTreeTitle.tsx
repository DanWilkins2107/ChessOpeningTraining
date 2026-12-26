import { useState } from 'react';
import { RenameButton } from '../../../../../../../../../../shared/RenameButton/RenameButton';
import { RenameMoveTreeForm } from '../../../../../../../../../../shared/RenameMoveTreeForm/RenameMoveTreeForm';
import { TitleName } from './elements/TitleName/TitleName';
import './MoveTreeTitle.css';

type MoveTreeTitleProps = {
  id: string;
  name: string;
  refetch: () => Promise<unknown>;
};

export function MoveTreeTitle({ id, name, refetch }: MoveTreeTitleProps) {
  // Undefined until first opened, so the pencil only takes focus on closing.
  const [renaming, setRenaming] = useState<boolean>();

  if (renaming)
    return (
      <RenameMoveTreeForm
        id={id}
        name={name}
        onRenamed={refetch}
        onClose={() => setRenaming(false)}
      />
    );

  return (
    <div className="move-tree-title">
      <TitleName name={name} />
      <RenameButton
        name={name}
        focus={renaming === false}
        onClick={() => setRenaming(true)}
      />
    </div>
  );
}
