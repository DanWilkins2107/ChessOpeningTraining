import { Button } from '../../../../shared/Button/Button';
import { RepertoireCardLoading } from '../../../../shared/RepertoireCardLoading/RepertoireCardLoading';
import { TrainChooseHeader } from '../../shared/TrainChooseHeader/TrainChooseHeader';

export function TrainChooseLoading() {
  return (
    <>
      <TrainChooseHeader>
        <Button variant="secondary" disabled>
          Select all
        </Button>
      </TrainChooseHeader>
      <RepertoireCardLoading />
    </>
  );
}
