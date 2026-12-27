import { useEffect, useMemo, useState } from 'react';
import { Board } from '../../../../../../elements/Board/Board';
import { Button } from '../../../../../../shared/Button/Button';
import { LineFeedback } from '../../../../../../shared/LineFeedback/LineFeedback';
import { linePosition } from '../../../../../../shared/linePosition/linePosition';
import { MovesSoFar } from '../../../../../../shared/MovesSoFar/MovesSoFar';
import { PlayLayout } from '../../../../../../shared/PlayLayout/PlayLayout';
import { PlayProgress } from '../../../../../../shared/PlayProgress/PlayProgress';
import { prefersReducedMotion } from '../../../../../../shared/prefersReducedMotion/prefersReducedMotion';
import { PromptTitle } from '../../../../../../shared/PromptTitle/PromptTitle';
import { Side } from '../../../../../../shared/Side/Side';
import './TrainingDevice.css';

const LINES = [
  {
    side: Side.White,
    detail: 'Play the line as White',
    moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6'.split(' '),
  },
  {
    side: Side.Black,
    detail: 'Play the line as Black',
    moves: 'e4 c6 d4 d5 e5 Bf5 Nf3 e6'.split(' '),
  },
  {
    side: Side.White,
    detail: 'Play the line as White',
    moves: 'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7'.split(' '),
  },
];

// Moves trained in each line.
const ASKED = 4;
// Ask and answer each one, then the result.
const STEPS = ASKED * 2 + 1;

// The training screen on a laptop or phone, playing itself on a loop.
export function TrainingDevice({ kind }: { kind: 'laptop' | 'phone' }) {
  const still = prefersReducedMotion();
  const [tick, setTick] = useState(still ? 4 : 0);
  const line = LINES[Math.floor(tick / STEPS) % LINES.length];
  const step = tick % STEPS;
  const complete = step === STEPS - 1;
  const answered = step % 2 === 1;

  useEffect(() => {
    if (still) return;
    const wait = complete ? 2200 : answered ? 900 : 1400;
    const timer = setTimeout(() => setTick(tick + 1), wait);
    return () => clearTimeout(timer);
  }, [still, tick, complete, answered]);

  const first = line.side === Side.White ? 0 : 1;
  const shown = complete
    ? line.moves.length
    : first + Math.floor(step / 2) * 2 + (answered ? 1 : 0);
  const moves = useMemo(() => line.moves.slice(0, shown), [line, shown]);
  const position = useMemo(() => linePosition(moves), [moves]);
  const trained =
    Math.floor(tick / STEPS) * ASKED + Math.min(ASKED, Math.ceil(step / 2));

  return (
    // Decorative: screen readers and the tab key skip it.
    <div className="training-device" data-kind={kind} inert>
      <div className="training-device-body">
        <div className="training-device-screen">
          <div className="training-device-app">
            <div className="training-device-header">Chess Opening Training</div>
            <PlayLayout
              progress={
                <PlayProgress
                  tone="accent"
                  heading="Training"
                  count={`${trained} ${trained === 1 ? 'move' : 'moves'} trained`}
                />
              }
              board={
                <Board
                  position={position}
                  orientation={line.side}
                  animatePieces
                  showMoveHints={false}
                />
              }
              prompt={
                <>
                  <PromptTitle
                    side={line.side}
                    heading="Your move"
                    detail={line.detail}
                  />
                  <MovesSoFar moves={moves} asking={!answered && !complete} />
                  <LineFeedback
                    tone={complete || answered ? 'right' : 'idle'}
                    text={
                      complete
                        ? 'Line complete: 4 of 4 right'
                        : answered
                          ? 'Correct'
                          : 'Play the move from your repertoire.'
                    }
                  />
                  <Button
                    variant={complete ? 'primary' : 'secondary'}
                    disabled={false}
                  >
                    {complete ? 'Next exercise' : 'Show move'}
                  </Button>
                </>
              }
            />
          </div>
        </div>
      </div>
      <div className="training-device-base" />
    </div>
  );
}
