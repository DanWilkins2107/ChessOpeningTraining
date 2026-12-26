import { useMemo, useState } from 'react';
import { Chess } from 'chess.ts';
import type { PartialMove } from 'chess.ts';
import { playMove } from '../../../elements/playMove/playMove';
import { currentQuestion } from '../../../shared/currentQuestion/currentQuestion';
import type { LineFeedbackProps } from '../../../shared/LineFeedback/LineFeedback';
import { STUB_EXERCISES, STUB_NAMES } from './stubExercises';
import type { StubName } from './stubExercises';

const PLAYED_MS = 700;
const SHOWN_MS = 1500;

type Result = { path: string[]; correct: boolean };

const last = <T>(items: T[]) => items[items.length - 1];

export function useStubSession(first: StubName) {
  const [name, setName] = useState(first);
  const [play, setPlay] = useState(STUB_EXERCISES[first]);
  const [results, setResults] = useState<Result[]>([]);
  // The move just played or shown, on the board before play carries on.
  const [justPlayed, setJustPlayed] = useState<string[]>();
  const [feedback, setFeedback] = useState<LineFeedbackProps>();
  const [trained, setTrained] = useState(0);

  const isSplit = play.type === 'split' || play.type === 'ownSplit';
  const question = currentQuestion(play);
  const atEnd = isSplit
    ? STUB_EXERCISES[name].toPlay[0].slice(0, -1)
    : last(play.done);
  const key = (justPlayed ?? question?.position ?? atEnd).join(' ');
  const moves = useMemo(() => key.split(' '), [key]);

  const settle = (
    next: typeof play,
    scored: Result[],
    shown: string[],
    text: LineFeedbackProps,
    ms: number,
  ) => {
    setPlay(next);
    setResults((all) => [...all, ...scored]);
    setTrained((count) => count + scored.length);
    setJustPlayed(shown);
    setFeedback(text);
    setTimeout(() => {
      setJustPlayed(undefined);
      setFeedback(undefined);
    }, ms);
  };

  const onMove = (move: PartialMove) => {
    if (!question || justPlayed) return;
    const chess = new Chess();
    for (const san of question.position) chess.move(san);
    const { san } = chess.move(move)!;
    const answer = playMove(play, san);
    if (answer.answer === 'right') {
      settle(
        answer.play,
        answer.scored,
        answer.scored[0].path,
        { tone: 'right', text: 'Correct' },
        PLAYED_MS,
      );
      return;
    }
    setPlay(answer.play);
    setFeedback(
      answer.answer === 'repeat'
        ? { tone: 'idle', text: `You've already found ${san}` }
        : { tone: 'wrong', text: 'Wrong move, try again' },
    );
  };

  const showMove = () => {
    if (!question || justPlayed) return;
    const shown = isSplit ? play.toPlay : [play.toPlay[0]];
    const names = shown.map(last).join(', ');
    settle(
      {
        ...play,
        toPlay: play.toPlay.filter((path) => !shown.includes(path)),
        done: [...play.done, ...shown],
        missed: false,
      },
      shown.map((path) => ({ path, correct: false })),
      isSplit ? question.position : shown[0],
      {
        tone: 'revealed',
        text:
          shown.length > 1
            ? `The moves were ${names}`
            : `The move was ${names}`,
      },
      SHOWN_MS,
    );
  };

  const next = () => {
    const following =
      STUB_NAMES[(STUB_NAMES.indexOf(name) + 1) % STUB_NAMES.length];
    setName(following);
    setPlay(STUB_EXERCISES[following]);
    setResults([]);
    setFeedback(undefined);
  };

  return {
    play,
    results,
    moves,
    asking: !!question && !justPlayed,
    complete: !question && !justPlayed,
    feedback,
    trained,
    onMove,
    showMove,
    next,
  };
}
