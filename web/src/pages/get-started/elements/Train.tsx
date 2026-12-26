import { useMemo, useState } from 'react';
import { Chess } from 'chess.ts';
import type { PartialMove } from 'chess.ts';
import { Board } from '../../../elements/Board/Board';
import { playMove } from '../../../elements/playMove/playMove';
import { showMove } from '../../../elements/showMove/showMove';
import { Button } from '../../../shared/Button/Button';
import { currentQuestion } from '../../../shared/currentQuestion/currentQuestion';
import type { ExercisePlay } from '../../../shared/ExercisePlay/ExercisePlay';
import { LineFeedback } from '../../../shared/LineFeedback/LineFeedback';
import type { LineFeedbackProps } from '../../../shared/LineFeedback/LineFeedback';
import { linePosition } from '../../../shared/linePosition/linePosition';
import { MovesSoFar } from '../../../shared/MovesSoFar/MovesSoFar';
import { normaliseStartFen } from '../../../shared/normaliseStartFen/normaliseStartFen';
import { PlayLayout } from '../../../shared/PlayLayout/PlayLayout';
import { PlayProgress } from '../../../shared/PlayProgress/PlayProgress';
import { PromptTitle } from '../../../shared/PromptTitle/PromptTitle';
import type { TrainedMove } from '../../../shared/TrainedMove/TrainedMove';
import { FoundMoves } from '../../train-session/elements/ExerciseSession/elements/ExercisePrompt/elements/FoundMoves/FoundMoves';
import { promptText } from '../../train-session/elements/ExerciseSession/elements/ExercisePrompt/elements/promptText/promptText';
import { sideToMove } from './trees';
import type { StarterTree } from './trees';

const INTROS = [
  {
    name: 'Play a line',
    why: 'Playing a move from memory helps it stick better than reading it.',
    us: 'We play your opponent, so it feels like a game, not homework.',
  },
  {
    name: 'Play their moves',
    why: 'Know what they want to play, and your own moves make more sense.',
    us: 'We train both sides of the board, not only yours.',
  },
  {
    name: 'Play another line',
    why: 'Mixing lines up makes you think, instead of repeating a pattern.',
    us: 'The moves you miss come back more often than the ones you know.',
  },
  {
    name: 'Find every reply',
    why: 'Real opponents leave the main line. Expect it and you won’t freeze.',
    us: 'We check you’re ready for every reply in your tree.',
  },
];

const prefixes = (line: string[], own: boolean, tree: StarterTree) =>
  line
    .map((_, i) => line.slice(0, i + 1))
    .filter((path) => (sideToMove(path.length - 1) === tree.side) === own);

function exercisesFor(tree: StarterTree): ExercisePlay[] {
  const [first, second] = tree.lines;
  const splitAt = first.findIndex((san, i) => san !== second[i]);
  const make = (type: ExercisePlay['type'], toPlay: string[][]) => ({
    type,
    side: tree.side,
    startFen: normaliseStartFen(tree.startFen),
    toPlay,
    done: [],
    missed: false,
  });
  return [
    make('line', prefixes(first, true, tree)),
    make('otherColour', prefixes(first, false, tree)),
    make('line', prefixes(second, true, tree)),
    make(
      'split',
      tree.lines.map((line) => line.slice(0, splitAt + 1)),
    ),
  ];
}

const isSplit = ({ type }: ExercisePlay) => type === 'split';

const movesOnBoard = (play: ExercisePlay) => {
  const question = currentQuestion(play);
  if (question) return question.position;
  const last = play.done[play.done.length - 1];
  return isSplit(play) ? last.slice(0, -1) : last;
};

export type Score = { right: number; total: number };

type TrainProps = { tree: StarterTree; onNext: (score: Score) => void };

export function Train({ tree, onNext }: TrainProps) {
  const [exercises] = useState(() => exercisesFor(tree));
  const [index, setIndex] = useState(0);
  const [started, setStarted] = useState(false);
  const [play, setPlay] = useState(exercises[0]);
  const [results, setResults] = useState<TrainedMove[]>([]);
  const [earlier, setEarlier] = useState<TrainedMove[]>([]);
  const [held, setHeld] = useState<string[]>();
  const [feedback, setFeedback] = useState<LineFeedbackProps>();

  const moves = useMemo(() => held ?? movesOnBoard(play), [held, play]);
  const position = useMemo(
    () => linePosition(moves, tree.startFen),
    [moves, tree],
  );
  const complete = !held && play.toPlay.length === 0;
  const asking = started && !held && !complete;
  const text = promptText(play);
  const intro = INTROS[index];
  const last = index === exercises.length - 1;

  const score = (
    next: { play: ExercisePlay; scored: TrainedMove[] },
    hold: string[],
    said: LineFeedbackProps,
    ms: number,
  ) => {
    setPlay(next.play);
    setResults([...results, ...next.scored]);
    setHeld(hold);
    setFeedback(said);
    setTimeout(() => {
      setHeld(undefined);
      setFeedback(undefined);
    }, ms);
  };

  const onMove = (move: PartialMove) => {
    if (!asking) return;
    const san = new Chess(position.value).move(move)!.san;
    const answer = playMove(play, san);
    if (answer.answer === 'right') {
      score(answer, [...moves, san], { tone: 'right', text: 'Correct' }, 700);
    } else if (answer.answer === 'wrong') {
      setPlay(answer.play);
      setFeedback({ tone: 'wrong', text: 'Wrong move, try again' });
    } else {
      setFeedback({ tone: 'idle', text: `You've already found ${san}` });
    }
  };

  const onShow = () => {
    if (!asking) return;
    const shown = showMove(play);
    const names = shown.scored.map(({ path }) => path.at(-1)).join(', ');
    score(
      shown,
      isSplit(play) ? moves : shown.scored[0].path,
      { tone: 'revealed', text: `It was ${names}` },
      1500,
    );
  };

  const goOn = () => {
    const all = [...earlier, ...results];
    if (last) {
      const right = all.filter(({ correct }) => correct).length;
      onNext({ right, total: all.length });
      return;
    }
    setEarlier(all);
    setIndex(index + 1);
    setPlay(exercises[index + 1]);
    setResults([]);
    setStarted(false);
  };

  const right = results.filter(({ correct }) => correct).length;
  const message: LineFeedbackProps = complete
    ? {
        tone: right === results.length ? 'right' : 'idle',
        text: `${text.complete}: ${right} of ${results.length} right`,
      }
    : (feedback ?? { tone: 'idle', text: ownWords(text.ask) });

  const introduction = (
    <>
      <PromptTitle side={text.side} heading={intro.name} detail={tree.name} />
      <div className="gs-why">
        <h3>Why it helps</h3>
        <p>{intro.why}</p>
        <h3>Why train it here</h3>
        <p>{intro.us}</p>
      </div>
      <Button disabled={false} onClick={() => setStarted(true)}>
        Start
      </Button>
    </>
  );

  const exercise = (
    <>
      <PromptTitle
        side={text.side}
        heading={text.heading}
        detail={ownWords(text.detail)}
      />
      <MovesSoFar moves={moves} asking={asking} />
      {isSplit(play) && (
        <FoundMoves results={results} left={play.toPlay.length} />
      )}
      <LineFeedback tone={message.tone} text={message.text} />
      {complete ? (
        <Button disabled={false} onClick={goOn}>
          {last ? 'Finish' : 'Next exercise'}
        </Button>
      ) : (
        <Button
          variant="secondary"
          disabled={false}
          aria-disabled={!asking}
          onClick={onShow}
        >
          {text.show}
        </Button>
      )}
    </>
  );

  return (
    <div className="gs-play">
      <PlayLayout
        progress={
          <PlayProgress
            tone="ink"
            heading="First training"
            count={`Exercise ${index + 1} of ${exercises.length}`}
            bar={{
              label: 'Exercises done',
              done: index + (complete ? 1 : 0),
              total: exercises.length,
            }}
          />
        }
        board={
          <Board
            position={position}
            orientation={tree.side}
            animatePieces
            showMoveHints
            onMove={onMove}
          />
        }
        prompt={started ? exercise : introduction}
      />
    </div>
  );
}

// The shared prompts still say repertoire, a word they haven't met yet.
const ownWords = (text: string) => text.replace('repertoire', 'move tree');
