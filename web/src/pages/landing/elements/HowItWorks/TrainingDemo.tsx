import { useEffect, useMemo, useState } from 'react';
import { Board } from '../../../../elements/Board/Board';
import { LineFeedback } from '../../../../shared/LineFeedback/LineFeedback';
import type { LineFeedbackProps } from '../../../../shared/LineFeedback/LineFeedback';
import { linePosition } from '../../../../shared/linePosition/linePosition';
import { prefersReducedMotion } from '../../../../shared/prefersReducedMotion/prefersReducedMotion';
import { Side } from '../../../../shared/Side/Side';
import { useInView } from './useInView';

type Frame = LineFeedbackProps & { moves: string; ms: number };

const ITALIAN = 'e4 e5 Nf3 Nc6 Bc4';
const FRAMES: Frame[] = [
  { moves: ITALIAN, tone: 'idle', text: 'You’re White', ms: 1200 },
  {
    moves: `${ITALIAN} Bc5`,
    tone: 'idle',
    text: 'They play Bc5. Your move',
    ms: 2200,
  },
  {
    moves: `${ITALIAN} Bc5 Nc3`,
    tone: 'wrong',
    text: 'Nc3 isn’t in your tree',
    ms: 2000,
  },
  {
    moves: `${ITALIAN} Bc5 c3`,
    tone: 'revealed',
    text: 'You play c3 here. We’ll ask again soon',
    ms: 2800,
  },
  {
    moves: `${ITALIAN} Bc5`,
    tone: 'idle',
    text: 'Here it is again. Your move',
    ms: 2200,
  },
  {
    moves: `${ITALIAN} Bc5 c3`,
    tone: 'right',
    text: 'c3 is correct',
    ms: 3000,
  },
];

// Plays one missed move, then the same move coming back, on a loop.
export function TrainingDemo() {
  const { ref, seen } = useInView<HTMLDivElement>();
  const [still] = useState(prefersReducedMotion);
  const [at, setAt] = useState(still ? FRAMES.length - 1 : 0);
  const frame = FRAMES[at];

  useEffect(() => {
    if (still || !seen) return;
    const timer = setTimeout(
      () => setAt((at + 1) % FRAMES.length),
      FRAMES[at].ms,
    );
    return () => clearTimeout(timer);
  }, [at, seen, still]);

  const position = useMemo(
    () => linePosition(frame.moves.split(' ')),
    [frame.moves],
  );

  return (
    <div ref={ref} className="training-demo">
      {/* Only a picture of the board, so nothing in it takes focus. */}
      <div inert>
        <Board
          position={position}
          orientation={Side.White}
          animatePieces
          showMoveHints={false}
        />
      </div>
      <div aria-hidden="true">
        <LineFeedback tone={frame.tone} text={frame.text} />
      </div>
    </div>
  );
}
