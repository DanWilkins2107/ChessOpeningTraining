import { ErrorMessage } from '../../../../../../../../../../../../shared/ErrorMessage/ErrorMessage';
import './EngineNotice.css';

// Why there is nothing to show.
export function EngineNotice({ failed }: { failed: boolean }) {
  return (
    <div className="engine-notice">
      {failed ? (
        <ErrorMessage>
          Couldn't run Stockfish. Switch it off and on to try again.
        </ErrorMessage>
      ) : (
        <p>No legal moves: the game is over.</p>
      )}
    </div>
  );
}
