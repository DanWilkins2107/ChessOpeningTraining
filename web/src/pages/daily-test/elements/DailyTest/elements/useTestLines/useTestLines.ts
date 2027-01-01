import { useMemo, useState } from 'react';
import type { PartialMove } from 'chess.ts';
import { playMove } from '../../../../../../shared/playMove/playMove';
import { showMove } from '../../../../../../shared/showMove/showMove';
import { currentQuestion } from '../../../../../../shared/currentQuestion/currentQuestion';
import type { ExercisePlay } from '../../../../../../shared/ExercisePlay/ExercisePlay';
import { isSplit } from '../../../../../../shared/isSplit/isSplit';
import { sanFor } from '../../../../../../shared/sanFor/sanFor';
import { shownText } from '../../../../../../shared/shownText/shownText';
import type { LineFeedbackProps } from '../../../../../../shared/LineFeedback/LineFeedback';
import {
  REPLY_DELAY_MS,
  REVEALED_REPLY_DELAY_MS,
} from './useTestLines.constants';

export function useTestLines(lines: ExercisePlay[], paused: boolean) {
  const [linesDone, setLinesDone] = useState(0);
  const [play, setPlay] = useState(lines[0]);
  const [feedback, setFeedback] = useState<LineFeedbackProps>();
  const [heldMoves, setHeldMoves] = useState<string[]>();
  const [missedPaths, setMissedPaths] = useState<string[][]>([]);
  const finished = linesDone === lines.length;
  const asking = !paused && !finished && !heldMoves;
  const moves = useMemo(
    () => heldMoves ?? currentQuestion(play)!.position,
    [heldMoves, play],
  );

  const continueAfter = (delayMs: number, playAfterAnswer: ExercisePlay) => {
    setTimeout(() => {
      if (playAfterAnswer.toPlay.length === 0) {
        setLinesDone(linesDone + 1);
        // Keep the final position and feedback behind the completion dialog.
        if (linesDone + 1 === lines.length) return;
        setPlay(lines[linesDone + 1]);
        setMissedPaths([]);
      }
      setHeldMoves(undefined);
      setFeedback(undefined);
    }, delayMs);
  };

  const onMove = (move: PartialMove) => {
    if (!asking) return;
    const san = sanFor(play.startFen, moves, move);
    const answer = playMove(play, san);
    setPlay(answer.play);
    switch (answer.answer) {
      case 'right':
        setHeldMoves([...moves, san]);
        setFeedback({ tone: 'right', text: 'Correct' });
        continueAfter(REPLY_DELAY_MS, answer.play);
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
    continueAfter(REVEALED_REPLY_DELAY_MS, next);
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
