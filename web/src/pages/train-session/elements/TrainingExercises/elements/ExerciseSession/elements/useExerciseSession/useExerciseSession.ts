import { useMemo, useState } from 'react';
import type { PartialMove } from 'chess.ts';
import { playMove } from '../../../../../../../../shared/playMove/playMove';
import { showMove } from '../../../../../../../../shared/showMove/showMove';
import type { useExercises } from '../../../../../../../../elements/useExercises/useExercises';
import { currentQuestion } from '../../../../../../../../shared/currentQuestion/currentQuestion';
import type { ExercisePlay } from '../../../../../../../../shared/ExercisePlay/ExercisePlay';
import type { LineFeedbackProps } from '../../../../../../../../shared/LineFeedback/LineFeedback';
import type { TrainedMove } from '../../../../../../../../shared/TrainedMove/TrainedMove';
import { isSplit } from '../../../../../../../../shared/isSplit/isSplit';
import { sanFor } from '../../../../../../../../shared/sanFor/sanFor';
import { shownText } from '../../../../../../../../shared/shownText/shownText';
import { usePickedPlay } from './elements/usePickedPlay/usePickedPlay';

const PLAYED_PAUSE_MS = 700;
// Longer, to leave time to read the move.
const SHOWN_PAUSE_MS = 1500;

type Exercises = ReturnType<typeof useExercises>;
type Chip = { path: string[]; correct: boolean; wrongTry?: boolean };

export function useExerciseSession(
  trees: Exercises['trees'],
  exercises: Exercises['exercises'],
  onScore: (move: TrainedMove) => void,
) {
  const { firstPlay, pickNextPlay } = usePickedPlay(trees, exercises);
  const [play, setPlay] = useState(firstPlay);
  const [results, setResults] = useState<TrainedMove[]>([]);
  // What the split panel shows, which isn't what is scored: a move found after
  // a wrong try is green here.
  const [chips, setChips] = useState<Chip[]>([]);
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
    setChips([
      ...chips,
      ...next.scored.map(({ path }) => ({
        path,
        correct: text.tone === 'right',
      })),
    ]);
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
        if (!chips.some(({ path }) => path.at(-1) === san)) {
          setChips([
            ...chips,
            { path: [...moves, san], correct: false, wrongTry: true },
          ]);
        }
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
    setPlay(pickNextPlay());
    setResults([]);
    setChips([]);
  };

  return {
    trained,
    play,
    results,
    chips,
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

const movesOnBoard = (play: ExercisePlay) => {
  const question = currentQuestion(play);
  if (question) return question.position;
  const last = play.done[play.done.length - 1];
  return isSplit(play) ? last.slice(0, -1) : last;
};
