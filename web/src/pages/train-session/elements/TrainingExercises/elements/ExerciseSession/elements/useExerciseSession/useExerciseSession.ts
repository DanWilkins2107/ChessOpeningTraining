import { useMemo, useState } from 'react';
import { Chess } from 'chess.ts';
import type { PartialMove } from 'chess.ts';
import { pickExercise } from '../../../../../../../../elements/pickExercise/pickExercise';
import { playMove } from '../../../../../../../../elements/playMove/playMove';
import { showMove } from '../../../../../../../../elements/showMove/showMove';
import { startExercise } from '../../../../../../../../elements/startExercise/startExercise';
import type { useExercises } from '../../../../../../../../elements/useExercises/useExercises';
import { currentQuestion } from '../../../../../../../../shared/currentQuestion/currentQuestion';
import type { ExercisePlay } from '../../../../../../../../shared/ExercisePlay/ExercisePlay';
import type { LineFeedbackProps } from '../../../../../../../../shared/LineFeedback/LineFeedback';
import type { TrainedMove } from '../../../../../../../../shared/TrainedMove/TrainedMove';
import { isSplit } from '../../shared/isSplit/isSplit';

const PLAYED_PAUSE_MS = 700;
// Longer, to leave time to read the move.
const SHOWN_PAUSE_MS = 1500;

type Exercises = ReturnType<typeof useExercises>;
type Picked = Omit<Parameters<typeof pickExercise>[1], 'exercises'>;

export function useExerciseSession(
  trees: Exercises['trees'],
  exercises: Exercises['exercises'],
  onScore: (move: TrainedMove) => void,
) {
  const pickNext = (picked: Picked) => {
    // There is always one to pick, as a session only opens with exercises.
    const next = pickExercise(trees, { ...picked, exercises })!;
    return { picked: next.session, play: startExercise(trees, next.exercise) };
  };

  const [first] = useState(() => pickNext({ pool: [], history: [] }));
  const [picked, setPicked] = useState<Picked>(first.picked);
  const [play, setPlay] = useState(first.play);
  const [results, setResults] = useState<TrainedMove[]>([]);
  const [trained, setTrained] = useState(0);
  const [feedback, setFeedback] = useState<LineFeedbackProps>();
  // The moves held on the board just after an answer, before play carries on.
  const [held, setHeld] = useState<string[]>();

  const moves = useMemo(() => held ?? movesOnBoard(play), [held, play]);
  const state = held ? 'paused' : unheldState(play);

  const score = (
    next: { play: ExercisePlay; scored: TrainedMove[] },
    hold: string[],
    text: LineFeedbackProps,
    pauseMs: number,
  ) => {
    next.scored.forEach(onScore);
    setPlay(next.play);
    setResults([...results, ...next.scored]);
    setTrained(trained + next.scored.length);
    setHeld(hold);
    setFeedback(text);
    setTimeout(() => {
      setHeld(undefined);
      setFeedback(undefined);
    }, pauseMs);
  };

  // The board and the button stay live between questions, so that they keep
  // keyboard focus.
  const onMove = (move: PartialMove) => {
    if (state !== 'asking') return;
    const san = sanFor(play.startFen, moves, move);
    const answer = playMove(play, san);
    switch (answer.answer) {
      case 'right':
        score(
          answer,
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

  const onShowMove = () => {
    if (state !== 'asking') return;
    const shown = showMove(play);
    score(
      shown,
      isSplit(play) ? moves : shown.scored[0].path,
      { tone: 'revealed', text: shownText(shown.scored) },
      SHOWN_PAUSE_MS,
    );
  };

  const onNext = () => {
    const next = pickNext(picked);
    setPicked(next.picked);
    setPlay(next.play);
    setResults([]);
  };

  return {
    trained,
    play,
    results,
    moves,
    state,
    feedback,
    onMove,
    onShowMove,
    onNext,
  } as const;
}

const unheldState = (play: ExercisePlay) =>
  play.toPlay.length > 0 ? 'asking' : 'complete';

const sanFor = (startFen: string, moves: string[], move: PartialMove) => {
  const chess = new Chess(startFen);
  for (const san of moves) chess.move(san);
  // The board only hands over legal moves.
  return chess.move(move)!.san;
};

const shownText = (shown: TrainedMove[]) => {
  const names = shown.map(({ path }) => path.at(-1)).join(', ');
  return shown.length === 1
    ? `The move was ${names}`
    : `The moves were ${names}`;
};

const movesOnBoard = (play: ExercisePlay) => {
  const question = currentQuestion(play);
  if (question) return question.position;
  const last = play.done[play.done.length - 1];
  return isSplit(play) ? last.slice(0, -1) : last;
};
