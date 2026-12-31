import { useEffect, useMemo, useState } from 'react';
import type { PartialMove } from 'chess.ts';
import { playMove } from '../../../../../../shared/playMove/playMove';
import { showMove } from '../../../../../../shared/showMove/showMove';
import { currentQuestion } from '../../../../../../shared/currentQuestion/currentQuestion';
import type { ExercisePlay } from '../../../../../../shared/ExercisePlay/ExercisePlay';
import { isSplit } from '../../../../../../shared/isSplit/isSplit';
import { sanFor } from '../../../../../../shared/sanFor/sanFor';
import { shownText } from '../../../../../../shared/shownText/shownText';
import type { LineFeedbackProps } from '../../../../../../shared/LineFeedback/LineFeedback';

const REPLY_DELAY_MS = 700;
const REVEALED_REPLY_DELAY_MS = 1500;

export function useTestLines(lines: ExercisePlay[]) {
  const [linesDone, setLinesDone] = useState(0);
  const [play, setPlay] = useState(lines[0]);
  const [feedback, setFeedback] = useState<LineFeedbackProps>();
  const [heldMoves, setHeldMoves] = useState<string[]>();
  const [missedPaths, setMissedPaths] = useState<string[][]>([]);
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
          setMissedPaths([]);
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
    const san = sanFor(play.startFen, moves, move);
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
    setPlay(next);
    setMissedPaths(scored.map(({ path }) => path));
    setHeldMoves(isSplit(play) ? moves : scored[0].path);
    setFeedback({ tone: 'revealed', text: shownText(scored) });
  };

  return {
    linesDone,
    finished,
    play,
    missedPaths,
    moves,
    asking,
    feedback,
    onMove,
    giveUp,
  };
}
