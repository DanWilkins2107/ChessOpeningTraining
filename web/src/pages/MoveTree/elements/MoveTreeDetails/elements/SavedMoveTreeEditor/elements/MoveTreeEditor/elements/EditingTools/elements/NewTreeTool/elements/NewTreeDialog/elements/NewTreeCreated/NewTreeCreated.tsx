import { generatePath, useNavigate } from 'react-router-dom';
import { MOVE_TREE_ROUTE_PATH } from '../../../../../../../../../../../../../../router.constants';
import { Button } from '../../../../../../../../../../../../../../../../shared/Button/Button';
import type { NewTreeState } from '../../../../../../../../shared/NewTreeState/NewTreeState';
import { DialogActions } from '../../../../../../../../../../../../../../../../shared/DialogActions/DialogActions';

type NewTreeCreatedProps = { moveTreeId: string; onStay: () => void };

export function NewTreeCreated({ moveTreeId, onStay }: NewTreeCreatedProps) {
  const navigate = useNavigate();

  function goToNewTree() {
    const state: NewTreeState = { openAtLastMove: true };
    void navigate(generatePath(MOVE_TREE_ROUTE_PATH, { moveTreeId }), {
      state,
    });
  }

  return (
    <DialogActions>
      <Button disabled={false} variant="secondary" onClick={onStay}>
        Stay here
      </Button>
      <Button disabled={false} autoFocus onClick={goToNewTree}>
        Go to new tree
      </Button>
    </DialogActions>
  );
}
