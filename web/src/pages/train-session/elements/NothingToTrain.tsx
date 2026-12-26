import { useNavigate } from 'react-router-dom';
import { Board } from '../../../elements/Board/Board';
import { Button } from '../../../shared/Button/Button';
import { linePosition } from '../../../shared/linePosition/linePosition';
import { PlayLayout } from '../../../shared/PlayLayout/PlayLayout';
import { PlayProgress } from '../../../shared/PlayProgress/PlayProgress';
import { Side } from '../../../shared/Side/Side';
import { REPERTOIRE_ROUTE_PATH } from '../../repertoire/router.constants';

const START = linePosition([]);

export function NothingToTrain() {
  const navigate = useNavigate();
  return (
    <PlayLayout
      progress={
        <PlayProgress
          tone="accent"
          heading="Training"
          count="0 moves trained"
        />
      }
      board={
        <Board
          position={START}
          orientation={Side.White}
          animatePieces
          showMoveHints
        />
      }
      prompt={
        <div className="train-session-empty">
          <h2>Nothing to train yet</h2>
          <p>
            Add some moves to your repertoire, then come back to train them.
          </p>
          <Button
            disabled={false}
            onClick={() => void navigate(REPERTOIRE_ROUTE_PATH)}
          >
            Go to your repertoire
          </Button>
        </div>
      }
    />
  );
}
