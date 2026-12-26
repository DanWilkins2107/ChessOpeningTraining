import { generatePath, useNavigate } from 'react-router-dom';
import { MOVE_TREE_ROUTE_PATH } from '../../../../../../../../../../../../../../router.constants';
import { Button } from '../../../../../../../../../../../../../../../../shared/Button/Button';
import { DialogActions } from '../../shared/DialogActions/DialogActions';

type NewTreeCreatedProps = { moveTreeId: string; onStay: () => void };

export function NewTreeCreated({ moveTreeId, onStay }: NewTreeCreatedProps) {
  const navigate = useNavigate();

  return (
    <DialogActions>
      <Button disabled={false} variant="secondary" onClick={onStay}>
        Stay here
      </Button>
      <Button
        disabled={false}
        autoFocus
        onClick={() =>
          navigate(generatePath(MOVE_TREE_ROUTE_PATH, { moveTreeId }))
        }
      >
        Go to new tree
      </Button>
    </DialogActions>
  );
}
