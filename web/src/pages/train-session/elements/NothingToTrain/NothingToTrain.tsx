import { useNavigate } from 'react-router-dom';
import { Board } from '../../../../elements/Board/Board';
import { Button } from '../../../../shared/Button/Button';
import { linePosition } from '../../../../shared/linePosition/linePosition';
import { PlayLayout } from '../../../../shared/PlayLayout/PlayLayout';
import { Side } from '../../../../shared/Side/Side';
import { REPERTOIRE_ROUTE_PATH } from '../../../repertoire/router.constants';
import { TrainingProgress } from '../../shared/TrainingProgress/TrainingProgress';
import './NothingToTrain.css';

const START_POSITION = linePosition([]);

export function NothingToTrain() {
  const navigate = useNavigate();
  return (
    <PlayLayout
      progress={<TrainingProgress trained={0} />}
      board={
        <Board
          position={START_POSITION}
          orientation={Side.White}
          animatePieces
          showMoveHints
        />
      }
      prompt={
        <div className="nothing-to-train">
          <h2>Nothing to train yet</h2>
          <p className="nothing-to-train-detail">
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
