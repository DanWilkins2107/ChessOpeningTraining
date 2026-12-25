import { useState } from 'react';
import { RenameButton } from '../../../../../../../../../../shared/RenameButton/RenameButton';
import { RenameMoveTreeForm } from '../../../../../../../../../../shared/RenameMoveTreeForm/RenameMoveTreeForm';
import './MoveTreeTitle.css';

type MoveTreeTitleProps = {
  id: string;
  name: string;
  refetch: () => Promise<unknown>;
};

export function MoveTreeTitle({ id, name, refetch }: MoveTreeTitleProps) {
  // Undefined until first opened, so the pencil only takes focus on closing.
  const [renaming, setRenaming] = useState<boolean>();

  const [showingFull, setShowingFull] = useState(false);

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
      <h1 className="move-tree-title-heading">
        <button
          type="button"
          className="move-tree-title-name"
          title={name}
          aria-expanded={showingFull}
          onClick={(e) => {
            const { scrollWidth, clientWidth } = e.currentTarget;
            setShowingFull(!showingFull && scrollWidth > clientWidth);
          }}
          onBlur={() => setShowingFull(false)}
          onKeyDown={(e) => e.key === 'Escape' && setShowingFull(false)}
        >
          {name}
        </button>
      </h1>
      {showingFull && <p className="move-tree-title-full">{name}</p>}
      <RenameButton
        name={name}
        focus={renaming === false}
        onClick={() => setRenaming(true)}
      />
    </div>
  );
}
