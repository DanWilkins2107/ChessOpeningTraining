import { useEffect, useMemo, useState } from 'react';
import { Chess } from 'chess.ts';
import type { PartialMove } from 'chess.ts';
import { Side } from '../../../../../../shared/Side/Side';
import type { LineFeedbackProps } from '../../../../../../shared/LineFeedback/LineFeedback';
import type { TestLine } from '../../../../shared/TestLine/TestLine';

const IDLE: LineFeedbackProps = {
  tone: 'idle',
  text: 'Play the move from your move tree.',
};

const REPLY_DELAY_MS = 600;
// Longer, to leave time to read the move.
const REVEALED_REPLY_DELAY_MS = 1500;

export function useTestLines(lines: TestLine[], paused: boolean) {
  const [linesDone, setLinesDone] = useState(0);
  const finished = linesDone === lines.length;
  // The last line stays on the board once the test is finished.
  const line = lines[finished ? linesDone - 1 : linesDone];

  const [ply, setPly] = useState(line.startPly);
  const [feedback, setFeedback] = useState(IDLE);
  const moves = useMemo(() => line.moves.slice(0, ply), [line, ply]);
  const asking =
    !paused && !finished && ply % 2 === (line.side === Side.White ? 0 : 1);

  useEffect(() => {
    if (
      paused ||
      finished ||
      (feedback.tone !== 'right' && feedback.tone !== 'revealed')
    )
      return;
    const delay =
      feedback.tone === 'right' ? REPLY_DELAY_MS : REVEALED_REPLY_DELAY_MS;
    const timer = setTimeout(() => {
      if (ply + 1 < line.moves.length) {
        setPly(ply + 1);
        setFeedback(IDLE);
        return;
      }
      setLinesDone(linesDone + 1);
      // The last line's final position and feedback stay.
      if (linesDone + 1 === lines.length) return;
      setPly(lines[linesDone + 1].startPly);
      setFeedback(IDLE);
    }, delay);
    return () => clearTimeout(timer);
  }, [paused, finished, feedback.tone, line, lines, linesDone, ply]);

  const advance = (moveFeedback: LineFeedbackProps) => {
    setFeedback(moveFeedback);
    setPly(ply + 1);
  };

  const play = (move: PartialMove) => {
    // The board and the give up button stay live while the reply is on its way,
    // so that they keep keyboard focus.
    if (!asking) return;
    const chess = new Chess();
    for (const san of moves) chess.move(san);
    // The board only hands over legal moves.
    const { san } = chess.move(move)!;
    if (san === line.moves[ply]) {
      advance({ tone: 'right', text: 'Correct' });
    } else {
      setFeedback({
        tone: 'wrong',
        text: 'Wrong move, try again',
      });
    }
  };

  const giveUp = () => {
    if (!asking) return;
    advance({ tone: 'revealed', text: `The move was ${line.moves[ply]}` });
  };

  return { linesDone, finished, line, moves, asking, feedback, play, giveUp };
}
