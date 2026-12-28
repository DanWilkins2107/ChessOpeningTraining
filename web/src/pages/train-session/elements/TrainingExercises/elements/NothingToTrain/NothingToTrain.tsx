import { useNavigate } from 'react-router-dom';
import { Board } from '../../../../../../elements/Board/Board';
import { Button } from '../../../../../../shared/Button/Button';
import { linePosition } from '../../../../../../shared/linePosition/linePosition';
import { PlayLayout } from '../../../../../../shared/PlayLayout/PlayLayout';
import { Side } from '../../../../../../shared/Side/Side';
import { useBoardSettings } from '../../../../../../shared/useBoardSettings/useBoardSettings';
import { MOVE_TREES_ROUTE_PATH } from '../../../../../move-trees/router.constants';
import { TrainingProgress } from '../../shared/TrainingProgress/TrainingProgress';
import './NothingToTrain.css';

const START_POSITION = linePosition([]);

const NO_MOVE_TREES_DETAIL =
  'Create a move tree, then come back to train its moves.';

const NO_MOVES_DETAIL =
  'Add some moves to a move tree, then come back to train them.';

export function NothingToTrain({ hasMoveTrees }: { hasMoveTrees: boolean }) {
  const navigate = useNavigate();
  const { animatePieces, showMoveHints } = useBoardSettings();
  return (
    <PlayLayout
      progress={<TrainingProgress trained={0} />}
      board={
        <Board
          position={START_POSITION}
          orientation={Side.White}
          animatePieces={animatePieces}
          showMoveHints={showMoveHints}
        />
      }
      prompt={
        <div className="nothing-to-train">
          <h2>Nothing to train yet</h2>
          <p className="nothing-to-train-detail">
            {hasMoveTrees ? NO_MOVES_DETAIL : NO_MOVE_TREES_DETAIL}
          </p>
          <Button
            disabled={false}
            onClick={() => void navigate(MOVE_TREES_ROUTE_PATH)}
          >
            Go to your move trees
          </Button>
        </div>
      }
    />
  );
}
