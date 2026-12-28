import { ErrorMessage } from '../../../../shared/ErrorMessage/ErrorMessage';
import { MoveTreesHeader } from '../../shared/MoveTreesHeader/MoveTreesHeader';

export function MoveTreesLoadError() {
  return (
    <>
      <MoveTreesHeader />
      <ErrorMessage>Couldn't load your move trees</ErrorMessage>
    </>
  );
}
