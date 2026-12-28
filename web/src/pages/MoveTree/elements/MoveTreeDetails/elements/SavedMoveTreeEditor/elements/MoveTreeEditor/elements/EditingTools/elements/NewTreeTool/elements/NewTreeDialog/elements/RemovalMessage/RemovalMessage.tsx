import { ErrorMessage } from '../../../../../../../../../../../../../../../../shared/ErrorMessage/ErrorMessage';
import type { SaveResult } from '../../../../../../../../shared/SaveResult/SaveResult';
import './RemovalMessage.css';

const WHY_NOT_REMOVED = {
  failed: ' yet. Stay here to keep trying.',
  conflict:
    ', as it was edited somewhere else. Stay here to choose which version to keep.',
  tooBig: ", as it's still too big to save. Stay here and delete more moves.",
};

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
