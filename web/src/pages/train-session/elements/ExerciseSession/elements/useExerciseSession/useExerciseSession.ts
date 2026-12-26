import { useMemo, useState } from 'react';
import { Chess } from 'chess.ts';
import type { PartialMove } from 'chess.ts';
import { playMove } from '../../../../../../elements/playMove/playMove';
import { showMove } from '../../../../../../elements/showMove/showMove';
import { currentQuestion } from '../../../../../../shared/currentQuestion/currentQuestion';
import type { ExercisePlay } from '../../../../../../shared/ExercisePlay/ExercisePlay';
import type { LineFeedbackProps } from '../../../../../../shared/LineFeedback/LineFeedback';
import type { TrainedMove } from '../../../../../../shared/TrainedMove/TrainedMove';

const PLAYED_PAUSE_MS = 700;
// Longer, to leave time to read the move.
const SHOWN_PAUSE_MS = 1500;

export function useExerciseSession(exercises: ExercisePlay[]) {
  const [index, setIndex] = useState(0);
  const [play, setPlay] = useState(exercises[index]);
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
    if (answer.answer === 'right') {
      score(
        answer,
        [...moves, san],
        { tone: 'right', text: 'Correct' },
        PLAYED_PAUSE_MS,
      );
    } else {
      setPlay(answer.play);
      setFeedback({ tone: 'wrong', text: 'Wrong move, try again' });
    }
  };

  const onShowMove = () => {
    if (state !== 'asking') return;
    const shown = showMove(play);
    const { path } = shown.scored[0];
    score(
      shown,
      path,
      { tone: 'revealed', text: `The move was ${path.at(-1)}` },
      SHOWN_PAUSE_MS,
    );
  };

  const onNext = () => {
    const following = (index + 1) % exercises.length;
    setIndex(following);
    setPlay(exercises[following]);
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

const movesOnBoard = (play: ExercisePlay) =>
  currentQuestion(play)?.position ?? play.done[play.done.length - 1];
