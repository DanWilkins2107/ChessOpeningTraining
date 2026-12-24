import { useEffect, useMemo, useState } from 'react';
import { Chess } from 'chess.ts';
import type { PartialMove } from 'chess.ts';
import { Side } from '../../../../shared/Side/Side';
import type { LineFeedbackProps } from '../../shared/LineFeedback/LineFeedback';
import type { TestLine } from '../../shared/TestLine/TestLine';

const IDLE: LineFeedbackProps = {
  tone: 'idle',
  text: 'Play the move from your repertoire.',
};

// Longer after a skip, to leave time to read which move was skipped.
const replyDelayMs = (tone: LineFeedbackProps['tone']) =>
  tone === 'skipped' ? 1500 : 600;

export function useTestLines(lines: TestLine[]) {
  const [linesDone, setLinesDone] = useState(0);
  const finished = linesDone === lines.length;
  // The last line stays on the board once the test is finished.
  const line = lines[finished ? linesDone - 1 : linesDone];

  const [ply, setPly] = useState(line.startPly);
  const [feedback, setFeedback] = useState(IDLE);
  const moves = useMemo(() => line.moves.slice(0, ply), [line, ply]);
  const asking = !finished && ply % 2 === (line.side === Side.White ? 0 : 1);

  // After the user's move, play the reply, or go on to the next line.
  useEffect(() => {
    if (finished || asking) return;
    const timer = setTimeout(() => {
      if (ply + 1 < line.moves.length) {
        setPly(ply + 1);
      } else {
        setLinesDone(linesDone + 1);
        setPly(lines[linesDone + 1]?.startPly ?? ply);
      }
      setFeedback(IDLE);
    }, replyDelayMs(feedback.tone));
    return () => clearTimeout(timer);
  }, [finished, asking, ply, line, lines, linesDone, feedback.tone]);

  // The board and the skip button stay live while the reply is on its way, so
  // that they keep keyboard focus.
  const play = (move: PartialMove) => {
    if (!asking) return;
    const chess = new Chess();
    for (const san of moves) chess.move(san);
    // The board only hands over legal moves.
    const { san } = chess.move(move)!;
    if (san === line.moves[ply]) {
      setFeedback({ tone: 'right', text: 'Correct' });
      setPly(ply + 1);
    } else {
      setFeedback({
        tone: 'wrong',
        text: `${san} isn't in your repertoire here. Try again.`,
      });
    }
  };

  const skip = () => {
    if (!asking) return;
    setFeedback({ tone: 'skipped', text: `The move was ${line.moves[ply]}` });
    setPly(ply + 1);
  };

  return { linesDone, finished, line, moves, asking, feedback, play, skip };
}
