import { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import {
  ConfirmDeleteMoveTree,
  DeleteButton,
} from '../../../../../../../../../../shared/DeleteMoveTree/DeleteMoveTree';
import { REPERTOIRE_ROUTE_PATH } from '../../../../../../../../../../pages/repertoire/router.constants';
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
  const [deleting, setDeleting] = useState<boolean>();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  if (renaming)
    return (
      <RenameMoveTreeForm
        id={id}
        name={name}
        onRenamed={refetch}
        onClose={() => setRenaming(false)}
      />
    );

  if (deleting)
    return (
      <ConfirmDeleteMoveTree
        id={id}
        name={name}
        onDeleted={async () => {
          // So the repertoire doesn't flash the deleted row from its cache.
          queryClient.removeQueries({ queryKey: ['repertoire'] });
          await navigate(REPERTOIRE_ROUTE_PATH, { replace: true });
        }}
        onClose={() => setDeleting(false)}
      />
    );

  return (
    <div className="move-tree-title">
      <h1 className="move-tree-title-name">{name}</h1>
      <RenameButton
        name={name}
        focus={renaming === false}
        onClick={() => setRenaming(true)}
      />
      <DeleteButton
        name={name}
        focus={deleting === false}
        onClick={() => setDeleting(true)}
      />
    </div>
  );
}
