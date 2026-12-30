import { useEffect, useMemo, useState } from 'react';
import { Chess } from 'chess.ts';
import type { PartialMove } from 'chess.ts';
import { playMove } from '../../../../../../elements/playMove/playMove';
import { showMove } from '../../../../../../elements/showMove/showMove';
import { currentQuestion } from '../../../../../../shared/currentQuestion/currentQuestion';
import type { ExercisePlay } from '../../../../../../shared/ExercisePlay/ExercisePlay';
import { isSplit } from '../../../../../../shared/isSplit/isSplit';
import type { LineFeedbackProps } from '../../../../../../shared/LineFeedback/LineFeedback';

const REPLY_DELAY_MS = 700;
const REVEALED_REPLY_DELAY_MS = 1500;

export function useTestLines(lines: ExercisePlay[]) {
  const [linesDone, setLinesDone] = useState(0);
  const [play, setPlay] = useState(lines[0]);
  const [feedback, setFeedback] = useState<LineFeedbackProps>();
  const [heldMoves, setHeldMoves] = useState<string[]>();
  const finished = linesDone === lines.length;
  const asking = !finished && !heldMoves;
  const moves = useMemo(
    () => heldMoves ?? currentQuestion(play)!.position,
    [heldMoves, play],
  );

  useEffect(() => {
    if (!heldMoves || finished) return;
    const timer = setTimeout(
      () => {
        if (play.toPlay.length === 0) {
          setLinesDone(linesDone + 1);
          // Keep the final position and feedback behind the completion dialog.
          if (linesDone + 1 === lines.length) return;
          setPlay(lines[linesDone + 1]);
        }
        setHeldMoves(undefined);
        setFeedback(undefined);
      },
      feedback?.tone === 'revealed' ? REVEALED_REPLY_DELAY_MS : REPLY_DELAY_MS,
    );
    return () => clearTimeout(timer);
  }, [heldMoves, finished, play, lines, linesDone, feedback]);

  const onMove = (move: PartialMove) => {
    if (!asking) return;
    const chess = new Chess(play.startFen);
    for (const san of moves) chess.move(san);
    // The board only hands over legal moves.
    const { san } = chess.move(move)!;
    const answer = playMove(play, san);
    setPlay(answer.play);
    switch (answer.answer) {
      case 'right':
        setHeldMoves([...moves, san]);
        setFeedback({ tone: 'right', text: 'Correct' });
        break;
      case 'wrong':
        setFeedback({ tone: 'wrong', text: 'Wrong move, try again' });
        break;
      case 'repeat':
        setFeedback({ tone: 'idle', text: "You've already found " + san });
        break;
    }
  };

  const giveUp = () => {
    if (!asking) return;
    const { play: next, scored } = showMove(play);
    const names = scored.map(({ path }) => path.at(-1));
    setPlay(next);
    setHeldMoves(isSplit(play) ? moves : scored[0].path);
    setFeedback({
      tone: 'revealed',
      text:
        names.length === 1
          ? 'The move was ' + names[0]
          : 'The moves were ' + names.join(', '),
    });
  };

  return { linesDone, finished, play, moves, asking, feedback, onMove, giveUp };
}
