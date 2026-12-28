import { RepertoireCardLoading } from '../../../../shared/RepertoireCardLoading/RepertoireCardLoading';
import { Skeleton } from '../../../../shared/Skeleton/Skeleton';
import { TrainChooseHeader } from '../../shared/TrainChooseHeader/TrainChooseHeader';
import './TrainChooseLoading.css';

export function TrainChooseLoading() {
  return (
    <>
      <TrainChooseHeader>
        <Skeleton className="train-choose-loading-select-all" />
      </TrainChooseHeader>
      <RepertoireCardLoading />
    </>
  );
}
