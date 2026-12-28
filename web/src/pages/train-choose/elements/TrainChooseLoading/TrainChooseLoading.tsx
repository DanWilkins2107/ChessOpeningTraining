import { Button } from '../../../../shared/Button/Button';
import { MoveTreesCardLoading } from '../../../../shared/MoveTreesCardLoading/MoveTreesCardLoading';
import { TrainChooseHeader } from '../../shared/TrainChooseHeader/TrainChooseHeader';

export function TrainChooseLoading() {
  return (
    <>
      <TrainChooseHeader>
        <Button variant="secondary" disabled>
          Select all
        </Button>
      </TrainChooseHeader>
      <MoveTreesCardLoading />
    </>
  );
}
