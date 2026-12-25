import { Board } from '../../elements/Board/Board';
import { Button } from '../../shared/Button/Button';
import { LineFeedback } from '../../shared/LineFeedback/LineFeedback';
import { linePosition } from '../../shared/linePosition/linePosition';
import { MovesSoFar } from '../../shared/MovesSoFar/MovesSoFar';
import { PlayLayout } from '../../shared/PlayLayout/PlayLayout';
import { PlayProgress } from '../../shared/PlayProgress/PlayProgress';
import { PromptTitle } from '../../shared/PromptTitle/PromptTitle';
import { Side } from '../../shared/Side/Side';
import './page.css';

// Stands in, part-way through a line, until training sessions pick exercises.
const STUB_MOVES = ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5'];
const STUB_POSITION = linePosition(STUB_MOVES);

export function TrainSession() {
  return (
    <PlayLayout
      progress={
        <PlayProgress
          heading="Training"
          count="Move 4 of 6"
          label="Your moves played"
          done={3}
          total={6}
        />
      }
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
          <PromptTitle
            side={Side.White}
            heading="Your move"
            detail="Play the line as White"
          />
          <MovesSoFar moves={STUB_MOVES} asking />
          <LineFeedback
            tone="idle"
            text="Play the move from your repertoire."
          />
          <div className="train-session-actions">
            <Button variant="secondary" disabled>
              Hint
            </Button>
            <Button variant="secondary" disabled>
              Show move
            </Button>
          </div>
        </>
      }
    />
  );
}
