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
const SHOWN_MOVE_PAUSE_MS = 1500;

type Exercises = ReturnType<typeof useExercises>;

export function useExerciseSession(
  trees: Exercises['trees'],
  exercises: Exercises['exercises'],
  onScore: (move: TrainedMove) => void,
) {
  const { firstPlay, pickNextPlay } = usePickedPlay(trees, exercises);
  const [play, setPlay] = useState(firstPlay);
  const [results, setResults] = useState<TrainedMove[]>([]);
  const [trained, setTrained] = useState(0);
  const [feedback, setFeedback] = useState<LineFeedbackProps>();
  const [heldMoves, setHeldMoves] = useState<string[]>();

  const moves = useMemo(
    () => heldMoves ?? movesOnBoard(play),
    [heldMoves, play],
  );
  const state = heldMoves ? 'paused' : unheldState(play);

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
    setHeldMoves(hold);
    setFeedback(text);
    setTimeout(() => {
      setHeldMoves(undefined);
      setFeedback(undefined);
    }, pauseMs);
  };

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
      SHOWN_MOVE_PAUSE_MS,
    );
  };

  const onNext = () => {
    setPlay(pickNextPlay());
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

const movesOnBoard = (play: ExercisePlay) => {
  const question = currentQuestion(play);
  if (question) return question.position;
  const last = play.done[play.done.length - 1];
  return isSplit(play) ? last.slice(0, -1) : last;
};
