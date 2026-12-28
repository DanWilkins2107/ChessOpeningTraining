import { useNavigate } from 'react-router-dom';
import { Button } from '../../../../../../shared/Button/Button';
import { EmptyMoveTreesCard } from '../../../../../../shared/EmptyMoveTreesCard/EmptyMoveTreesCard';
import { MOVE_TREES_ROUTE_PATH } from '../../../../../move-trees/router.constants';

export function NothingToTrain() {
  const navigate = useNavigate();

  return (
    <EmptyMoveTreesCard title="No move trees to train yet">
      <Button
        disabled={false}
        onClick={() => void navigate(MOVE_TREES_ROUTE_PATH)}
      >
        Go to move trees
      </Button>
    </EmptyMoveTreesCard>
  );
}
