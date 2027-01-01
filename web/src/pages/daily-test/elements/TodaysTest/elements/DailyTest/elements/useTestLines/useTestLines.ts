import { useMemo, useState } from 'react';
import type { PartialMove } from 'chess.ts';
import { playMove } from '../../../../../../../../shared/playMove/playMove';
import { showMove } from '../../../../../../../../shared/showMove/showMove';
import { currentQuestion } from '../../../../../../../../shared/currentQuestion/currentQuestion';
import type { TrainedMove } from '../../../../../../../../shared/TrainedMove/TrainedMove';
import type { ExercisePlay } from '../../../../../../../../shared/ExercisePlay/ExercisePlay';
import { isSplit } from '../../../../../../../../shared/isSplit/isSplit';
import { sanFor } from '../../../../../../../../shared/sanFor/sanFor';
import { shownText } from '../../../../../../../../shared/shownText/shownText';
import type { StartedTest } from '../../../../shared/StartedTest/StartedTest';
import { resumeLine } from './elements/resumeLine/resumeLine';
import type { LineFeedbackProps } from '../../../../../../../../shared/LineFeedback/LineFeedback';

const REPLY_DELAY_MS = 700;
const REVEALED_REPLY_DELAY_MS = 1500;

export function useTestLines(
  test: StartedTest,
  saveAnswer: (playAfterAnswer: ExercisePlay, scored: TrainedMove[]) => void,
  paused: boolean,
) {
  const { lines } = test;
  const [resumedState] = useState(() => resumeTest(test));
  // Behind the saved progress until the next line shows.
  const [linesDone, setLinesDone] = useState(test.line_index);
  const [play, setPlay] = useState(resumedState.play);
  const [feedback, setFeedback] = useState(resumedState.feedback);
  const [heldMoves, setHeldMoves] = useState(resumedState.heldMoves);
  const [missedPaths, setMissedPaths] = useState<string[][]>([]);
  const finished = linesDone === lines.length;
  const asking = !paused && !finished && !heldMoves;
  const moves = useMemo(
    () => heldMoves ?? currentQuestion(play)!.position,
    [heldMoves, play],
  );

  const askNextMove = () => {
    setHeldMoves(undefined);
    setFeedback(undefined);
  };

  const startNextLine = () => {
    const nextIndex = linesDone + 1;
    setLinesDone(nextIndex);
    // Keep the final position and feedback behind the completion dialog.
    if (nextIndex === lines.length) return;
    setPlay(resumeLine(lines[nextIndex]));
    setMissedPaths([]);
    askNextMove();
  };

  const continueAfter = (delayMs: number, playAfterAnswer: ExercisePlay) => {
    const lineDone = playAfterAnswer.toPlay.length === 0;
    setTimeout(lineDone ? startNextLine : askNextMove, delayMs);
  };

  const onMove = (move: PartialMove) => {
    if (!asking) return;
    const san = sanFor(play.startFen, moves, move);
    const answer = playMove(play, san);
    setPlay(answer.play);
    switch (answer.answer) {
      case 'right':
        saveAnswer(answer.play, answer.scored);
        setHeldMoves([...moves, san]);
        setFeedback({ tone: 'right', text: 'Correct' });
        continueAfter(REPLY_DELAY_MS, answer.play);
        break;
      case 'wrong':
        saveAnswer(answer.play, []);
        setFeedback({ tone: 'wrong', text: 'Wrong move, try again' });
        break;
      case 'repeat':
        setFeedback({ tone: 'idle', text: "You've already found " + san });
        break;
    }
  };

  const giveUp = () => {
    if (!asking) return;
    const { play: playAfterAnswer, scored } = showMove(play);
    setPlay(playAfterAnswer);
    saveAnswer(playAfterAnswer, scored);
    setMissedPaths(scored.map(({ path }) => path));
    setHeldMoves(isSplit(play) ? moves : scored[0].path);
    setFeedback({ tone: 'revealed', text: shownText(scored) });
    continueAfter(REVEALED_REPLY_DELAY_MS, playAfterAnswer);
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

function resumeTest({ lines, line_index, results }: StartedTest): {
  play: ExercisePlay;
  heldMoves?: string[];
  feedback?: LineFeedbackProps;
} {
  const currentLineIndex = Math.min(line_index, lines.length - 1);
  const play = resumeLine(
    lines[currentLineIndex],
    results.at(currentLineIndex),
  );
  if (line_index < lines.length) return { play };
  // Already finished: the final position, as it was left behind the completion dialog.
  return {
    play,
    heldMoves: play.done.at(-1),
    feedback: { tone: 'idle', text: 'Test complete' },
  };
}
