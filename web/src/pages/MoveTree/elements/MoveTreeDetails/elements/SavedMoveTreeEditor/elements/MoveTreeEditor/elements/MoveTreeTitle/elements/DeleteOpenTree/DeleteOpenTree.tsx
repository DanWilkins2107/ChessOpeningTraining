import { useEffect, useRef } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { ConfirmDelete } from '../../../../../../../../../../../../shared/ConfirmDelete/ConfirmDelete';
import { SAVED_MOVE_TREES_QUERY_KEY } from '../../../../../../../../../../../../shared/useSavedMoveTrees/useSavedMoveTrees.constants';
import { MOVE_TREES_ROUTE_PATH } from '../../../../../../../../../../../move-trees/router.constants';

type DeleteOpenTreeProps = {
  id: string;
  name: string;
  stopCountingAsUnsaved: () => void;
  onClose: () => void;
};

export function DeleteOpenTree({
  id,
  name,
  stopCountingAsUnsaved,
  onClose,
}: DeleteOpenTreeProps) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const isOpen = useRef(false);

  useEffect(() => {
    isOpen.current = true;
    return () => {
      isOpen.current = false;
    };
  }, []);

  async function leaveDeletedTree() {
    stopCountingAsUnsaved();
    // So no list shows the deleted tree: dropped if it isn't on screen,
    // refetched if it is.
    const queryKey = [SAVED_MOVE_TREES_QUERY_KEY];
    queryClient.removeQueries({ queryKey, type: 'inactive' });
    void queryClient.invalidateQueries({ queryKey });
    // They may have gone to another page during a slow delete.
    if (isOpen.current)
      await navigate(MOVE_TREES_ROUTE_PATH, { replace: true });
  }

  return (
    <ConfirmDelete
      table="move_trees"
      id={id}
      name={name}
      onDeleted={leaveDeletedTree}
      onClose={onClose}
    />
  );
}
