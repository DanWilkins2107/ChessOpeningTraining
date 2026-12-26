import { useNavigate } from 'react-router-dom';
import { Button } from '../../../../../../shared/Button/Button';
import { EmptyRepertoireCard } from '../../../../../../shared/EmptyRepertoireCard/EmptyRepertoireCard';
import { REPERTOIRE_ROUTE_PATH } from '../../../../../repertoire/router.constants';

export function NothingToTrain() {
  const navigate = useNavigate();

  return (
    <EmptyRepertoireCard title="No move trees to train yet">
      <Button
        disabled={false}
        onClick={() => void navigate(REPERTOIRE_ROUTE_PATH)}
      >
        Go to repertoire
      </Button>
    </EmptyRepertoireCard>
  );
}
