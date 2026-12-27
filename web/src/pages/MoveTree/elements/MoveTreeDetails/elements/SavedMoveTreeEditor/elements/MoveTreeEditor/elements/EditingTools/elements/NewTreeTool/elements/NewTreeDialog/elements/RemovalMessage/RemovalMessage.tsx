import { ErrorMessage } from '../../../../../../../../../../../../../../../../shared/ErrorMessage/ErrorMessage';
import './RemovalMessage.css';

type RemovalMessageProps = {
  saved: boolean;
  removed: string;
  treeName: string;
};

export function RemovalMessage({
  saved,
  removed,
  treeName,
}: RemovalMessageProps) {
  if (!saved)
    return (
      <ErrorMessage>
        {`Couldn't remove ${removed} from ${treeName} yet. Stay here to keep trying.`}
      </ErrorMessage>
    );

  return (
    <p className="removal-message">
      Removed {removed} from {treeName}.
    </p>
  );
}
