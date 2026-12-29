import { useMemo, useState } from 'react';
import { Chess } from 'chess.ts';
import type { PartialMove } from 'chess.ts';
import { playMove } from '../../../../../../elements/playMove/playMove';
import { showMove } from '../../../../../../elements/showMove/showMove';
import { currentQuestion } from '../../../../../../shared/currentQuestion/currentQuestion';
import type { ExercisePlay } from '../../../../../../shared/ExercisePlay/ExercisePlay';
import type { LineFeedbackProps } from '../../../../../../shared/LineFeedback/LineFeedback';
import { isSplit } from '../../../../../train-session/elements/TrainingExercises/elements/ExerciseSession/shared/isSplit/isSplit';
import type { TestLine } from '../../shared/TestLine/TestLine';

const PLAYED_PAUSE_MS = 700;
// Longer, to leave time to read the moves.
const SHOWN_PAUSE_MS = 1500;

export function useTestLines(
  lines: TestLine[],
  firstLine: number,
  onAnswer: () => void,
) {
  const [linesDone, setLinesDone] = useState(firstLine);
  const [play, setPlay] = useState(() => startLine(lines[firstLine]));
  const [feedback, setFeedback] = useState<LineFeedbackProps>();
  // The moves held on the board just after an answer, before play carries on.
  const [held, setHeld] = useState<string[]>();

  const finished = linesDone === lines.length;
  const moves = useMemo(() => held ?? movesOnBoard(play), [held, play]);
  const asking = !finished && !held;

  const answered = (
    next: ExercisePlay,
    hold: string[],
    text: LineFeedbackProps,
    pauseMs: number,
  ) => {
    setPlay(next);
    setHeld(hold);
    setFeedback(text);
    onAnswer();
    setTimeout(() => {
      const lineDone = next.toPlay.length === 0;
      if (lineDone) setLinesDone(linesDone + 1);
      // The last line stays on the board once the test is finished.
      if (lineDone && linesDone + 1 === lines.length) return;
      if (lineDone) setPlay(startLine(lines[linesDone + 1]));
      setHeld(undefined);
      setFeedback(undefined);
    }, pauseMs);
  };

  const onMove = (move: PartialMove) => {
    if (!asking) return;
    const chess = new Chess(play.startFen);
    for (const san of moves) chess.move(san);
    // The board only hands over legal moves.
    const { san } = chess.move(move)!;
    const answer = playMove(play, san);
    switch (answer.answer) {
      case 'right':
        answered(
          answer.play,
          [...moves, san],
          { tone: 'right', text: 'Correct' },
          PLAYED_PAUSE_MS,
        );
        break;
      case 'wrong':
        setPlay(answer.play);
        setFeedback({ tone: 'wrong', text: 'Wrong move, try again' });
        break;
      case 'repeat':
        setFeedback({ tone: 'idle', text: `You've already found ${san}` });
        break;
    }
  };

  const onGiveUp = () => {
    if (!asking) return;
    const shown = showMove(play);
    const names = shown.scored.map(({ path }) => path.at(-1)).join(', ');
    answered(
      shown.play,
      isSplit(play) ? moves : shown.scored[0].path,
      {
        tone: 'revealed',
        text:
          shown.scored.length === 1
            ? `The move was ${names}`
            : `The moves were ${names}`,
      },
      SHOWN_PAUSE_MS,
    );
  };

  return {
    linesDone,
    finished,
    play,
    moves,
    asking,
    feedback,
    onMove,
    onGiveUp,
  };
}

const startLine = (line: TestLine): ExercisePlay => ({
  type: line.type,
  side: line.side,
  startFen: line.startFen,
  toPlay:
    'replies' in line
      ? line.replies.map((san) => [...line.path, san])
      : line.askedMoveIndexes.map((index) => line.path.slice(0, index + 1)),
  done: [],
  missed: false,
});

const movesOnBoard = (play: ExercisePlay) => {
  const question = currentQuestion(play);
  if (question) return question.position;
  const last = play.done[play.done.length - 1];
  return isSplit(play) ? last.slice(0, -1) : last;
};
