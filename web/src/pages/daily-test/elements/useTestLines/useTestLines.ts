import { useEffect, useMemo, useState } from 'react';
import { Chess } from 'chess.ts';
import type { PartialMove } from 'chess.ts';
import type { LineFeedbackProps } from '../LineFeedback/LineFeedback';
import type { TestLine } from '../TestLine/TestLine';

const IDLE: LineFeedbackProps = {
  tone: 'idle',
  text: 'Play the move from your repertoire.',
};

const REPLY_DELAY_MS = 600;
// Longer, to leave time to read which move was skipped.
const SKIPPED_REPLY_DELAY_MS = 1500;

export function useTestLines(lines: TestLine[]) {
  const [linesDone, setLinesDone] = useState(0);
  const finished = linesDone === lines.length;
  // The last line stays on the board once the test is finished.
  const line = lines[finished ? linesDone - 1 : linesDone];

  const [ply, setPly] = useState(line.startPly);
  const [feedback, setFeedback] = useState(IDLE);
  const moves = useMemo(() => line.moves.slice(0, ply), [line, ply]);
  const asking = !finished && ply % 2 === (line.side === 'white' ? 0 : 1);
  const replyDelay =
    feedback.tone === 'skipped' ? SKIPPED_REPLY_DELAY_MS : REPLY_DELAY_MS;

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
    }, replyDelay);
    return () => clearTimeout(timer);
  }, [finished, asking, ply, line, lines, linesDone, replyDelay]);

  const play = (move: PartialMove) => {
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
    setFeedback({ tone: 'skipped', text: `The move was ${line.moves[ply]}` });
    setPly(ply + 1);
  };

  return { linesDone, finished, line, moves, asking, feedback, play, skip };
}
