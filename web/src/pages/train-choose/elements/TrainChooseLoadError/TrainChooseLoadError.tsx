import { ErrorMessage } from '../../../../shared/ErrorMessage/ErrorMessage';
import { TrainChooseHeader } from '../../shared/TrainChooseHeader/TrainChooseHeader';

export function TrainChooseLoadError() {
  return (
    <>
      <TrainChooseHeader />
      <ErrorMessage>Couldn't load your repertoire</ErrorMessage>
    </>
  );
}
