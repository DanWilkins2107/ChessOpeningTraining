import { useNavigate } from 'react-router-dom';
import { Board } from '../../../../../../elements/Board/Board';
import { Button } from '../../../../../../shared/Button/Button';
import { linePosition } from '../../../../../../shared/linePosition/linePosition';
import { PlayLayout } from '../../../../../../shared/PlayLayout/PlayLayout';
import { PlayProgress } from '../../../../../../shared/PlayProgress/PlayProgress';
import { Side } from '../../../../../../shared/Side/Side';
import { useBoardSettings } from '../../../../../../shared/useBoardSettings/useBoardSettings';
import { MOVE_TREES_ROUTE_PATH } from '../../../../../move-trees/router.constants';
import '../../../../../train-session/elements/TrainingExercises/elements/NothingToTrain/NothingToTrain.css';

const START_POSITION = linePosition([]);

export function NothingToTest() {
  const navigate = useNavigate();
  const { animatePieces, showMoveHints } = useBoardSettings();
  return (
    <PlayLayout
      progress={
        <PlayProgress tone="ink" heading="Daily test" count="No lines yet" />
      }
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
          <h2>Nothing to test yet</h2>
          <p className="nothing-to-train-detail">
            Add some moves to a move tree, then come back for your daily test.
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
