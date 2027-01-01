import { ErrorMessage } from '../../../../../../../../../../../../../../../../shared/ErrorMessage/ErrorMessage';
import type { SaveResult } from '../../../../../../../../shared/SaveResult/SaveResult';
import { WHY_NOT_REMOVED } from './RemovalMessage.constants';
import './RemovalMessage.css';

type RemovalMessageProps = {
  result: SaveResult;
  removedMovesText: string;
  treeName: string;
};

export function RemovalMessage({
  result,
  removedMovesText,
  treeName,
}: RemovalMessageProps) {
  if (result !== 'saved')
    return (
      <ErrorMessage>
        {`Couldn't remove ${removedMovesText} from ${treeName}${WHY_NOT_REMOVED[result]}`}
      </ErrorMessage>
    );

  return (
    <p className="removal-message">
      Removed {removedMovesText} from {treeName}.
    </p>
  );
}
