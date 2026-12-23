import { Board } from '../../elements/Board/Board';
import { Button } from '../../shared/Button/Button';
import { Side } from '../../shared/Side/Side';
import { linePosition } from '../../shared/linePosition/linePosition';
import { PlayedMoves } from './elements/PlayedMoves/PlayedMoves';
import { TrainingLayout } from './elements/TrainingLayout/TrainingLayout';
import './page.css';

// Stands in, part-way through a line, until training sessions pick exercises.
const STUB_MOVES = ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5'];
const STUB_POSITION = linePosition(STUB_MOVES);

export function TrainSession() {
  return (
    <TrainingLayout
      board={
        <Board
          position={STUB_POSITION}
          orientation={Side.White}
          animatePieces
          showMoveHints
        />
      }
      prompt={
        <>
          <p className="train-session-kind">Play the line as White</p>
          <h1 className="train-session-title">Your move</h1>
        </>
      }
      feedback="Play the move from your repertoire"
      progress={
        <div className="train-session-progress">
          <progress
            aria-label="Your moves played"
            className="train-session-bar"
            max={6}
            value={3}
          />
          <span>3 of 6</span>
        </div>
      }
      moves={<PlayedMoves moves={STUB_MOVES} />}
      actions={
        <>
          <Button variant="secondary" disabled>
            Hint
          </Button>
          <Button variant="secondary" disabled>
            Show move
          </Button>
        </>
      }
    />
  );
}
