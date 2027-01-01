import { useMemo, useState } from 'react';
import type { PartialMove } from 'chess.ts';
import { playMove } from '../../../../../../../../shared/playMove/playMove';
import { showMove } from '../../../../../../../../shared/showMove/showMove';
import type { useExercises } from '../../../../../../../../elements/useExercises/useExercises';
import type { ExercisePlay } from '../../../../../../../../shared/ExercisePlay/ExercisePlay';
import type { LineFeedbackProps } from '../../../../../../../../shared/LineFeedback/LineFeedback';
import type { TrainedMove } from '../../../../../../../../shared/TrainedMove/TrainedMove';
import { isSplit } from '../../../../../../../../shared/isSplit/isSplit';
import { sanFor } from '../../../../../../../../shared/sanFor/sanFor';
import { shownText } from '../../../../../../../../shared/shownText/shownText';
import { movesOnBoard } from './elements/movesOnBoard/movesOnBoard';
import { askingOrComplete } from './elements/askingOrComplete/askingOrComplete';
import { usePickedPlay } from './elements/usePickedPlay/usePickedPlay';
import {
  PLAYED_PAUSE_MS,
  SHOWN_PAUSE_MS,
} from './useExerciseSession.constants';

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
  // The moves held on the board just after an answer, before play carries on.
  const [held, setHeld] = useState<string[]>();

  const moves = useMemo(() => held ?? movesOnBoard(play), [held, play]);
  const state = held ? 'paused' : askingOrComplete(play);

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
