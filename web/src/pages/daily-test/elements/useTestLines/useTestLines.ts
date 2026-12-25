import { useMemo, useState } from 'react';
import { Chess } from 'chess.ts';
import type { PartialMove } from 'chess.ts';
import { Side } from '../../../../shared/Side/Side';
import type { LineFeedbackProps } from '../../../../shared/LineFeedback/LineFeedback';
import type { TestLine } from '../../shared/TestLine/TestLine';

const IDLE: LineFeedbackProps = {
  tone: 'idle',
  text: 'Play the move from your repertoire.',
};

const REPLY_DELAY_MS = 600;
// Longer, to leave time to read the move.
const REVEALED_REPLY_DELAY_MS = 1500;

export function useTestLines(lines: TestLine[]) {
  const [linesDone, setLinesDone] = useState(0);
  const finished = linesDone === lines.length;
  // The last line stays on the board once the test is finished.
  const line = lines[finished ? linesDone - 1 : linesDone];

  const [ply, setPly] = useState(line.startPly);
  const [feedback, setFeedback] = useState(IDLE);
  const moves = useMemo(() => line.moves.slice(0, ply), [line, ply]);
  const asking = !finished && ply % 2 === (line.side === Side.White ? 0 : 1);

  // Plays the expected move, then the reply or the next line after a delay.
  const advance = (moveFeedback: LineFeedbackProps, delayMs: number) => {
    setFeedback(moveFeedback);
    setPly(ply + 1);
    setTimeout(() => {
      if (ply + 2 < line.moves.length) {
        setPly(ply + 2);
        setFeedback(IDLE);
        return;
      }
      setLinesDone(linesDone + 1);
      // The last line's final position and feedback stay.
      if (linesDone + 1 === lines.length) return;
      setPly(lines[linesDone + 1].startPly);
      setFeedback(IDLE);
    }, delayMs);
  };

  // The board and the give up button stay live while the reply is on its way, so
  // that they keep keyboard focus.
  const play = (move: PartialMove) => {
    if (!asking) return;
    const chess = new Chess();
    for (const san of moves) chess.move(san);
    // The board only hands over legal moves.
    const { san } = chess.move(move)!;
    if (san === line.moves[ply]) {
      advance({ tone: 'right', text: 'Correct' }, REPLY_DELAY_MS);
    } else {
      setFeedback({
        tone: 'wrong',
        text: 'Wrong move, try again',
      });
    }
  };

  const giveUp = () => {
    if (!asking) return;
    advance(
      { tone: 'revealed', text: `The move was ${line.moves[ply]}` },
      REVEALED_REPLY_DELAY_MS,
    );
  };

  return { linesDone, finished, line, moves, asking, feedback, play, giveUp };
}
