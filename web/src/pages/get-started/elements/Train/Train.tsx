import { useMemo, useState } from 'react';
import { Board } from '../../../../elements/Board/Board';
import { Button } from '../../../../shared/Button/Button';
import { linePosition } from '../../../../shared/linePosition/linePosition';
import { otherSide } from '../../../../shared/otherSide/otherSide';
import { PlayLayout } from '../../../../shared/PlayLayout/PlayLayout';
import { PlayProgress } from '../../../../shared/PlayProgress/PlayProgress';
import { PromptTitle } from '../../../../shared/PromptTitle/PromptTitle';
import { ExercisePrompt } from '../../../train-session/elements/ExerciseSession/elements/ExercisePrompt/ExercisePrompt';
import { useExerciseSession } from '../../../train-session/elements/ExerciseSession/elements/useExerciseSession/useExerciseSession';
import type { ReadyMadeMoveTree } from '../../shared/readyMadeMoveTrees/readyMadeMoveTrees.constants';
import { exercisesFor } from './exercisesFor';
import './Train.css';

// `why` shows before the exercise, `us` once it's done.
const EXERCISES = [
  {
    name: 'Play a line',
    why: 'Playing from memory makes moves stick.',
    us: 'We play your opponent, so it feels like a real game.',
  },
  {
    name: 'Play their moves',
    why: 'Know their plan, and yours makes more sense.',
    us: 'We train both sides, not just yours.',
  },
  {
    name: 'Play another line',
    why: 'Switching lines keeps you thinking.',
    us: 'Moves you miss come back more often.',
  },
  {
    name: 'Find every reply',
    why: 'Opponents won’t always play the main line.',
    us: 'We check you’re ready for every reply.',
  },
];

type TrainProps = { tree: ReadyMadeMoveTree; onNext: () => void };

export function Train({ tree, onNext }: TrainProps) {
  const [exercises] = useState(() => exercisesFor(tree));
  const session = useExerciseSession(exercises);
  const { index, play, moves, state } = session;
  const [started, setStarted] = useState(false);
  const position = useMemo(
    () => linePosition(moves, play.startFen),
    [moves, play.startFen],
  );
  const { name, why, us } = EXERCISES[index];
  const last = index === exercises.length - 1;
  const complete = state === 'complete';
  const theirs = play.type === 'otherColour' || play.type === 'split';

  const goOn = () => {
    if (last) return onNext();
    session.onNext();
    setStarted(false);
  };

  return (
    <div className="first-training">
      <PlayLayout
        progress={
          <PlayProgress
            tone="ink"
            heading="First training"
            count={`${index + 1} of ${exercises.length}`}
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
            orientation={play.side}
            animatePieces
            showMoveHints={started}
            onMove={(move) => started && session.onMove(move)}
          />
        }
        prompt={
          started ? (
            <ExercisePrompt
              play={play}
              results={session.results}
              moves={moves}
              state={state}
              feedback={session.feedback}
              onShowMove={session.onShowMove}
              onNext={goOn}
              nextLabel={last ? 'Finish' : 'Next exercise'}
              note={complete && <p className="first-training-reason">{us}</p>}
            />
          ) : (
            <>
              <PromptTitle
                side={theirs ? otherSide(play.side) : play.side}
                heading={name}
                detail={tree.name}
              />
              <p className="first-training-reason">{why}</p>
              <Button disabled={false} onClick={() => setStarted(true)}>
                Start
              </Button>
            </>
          )
        }
      />
    </div>
  );
}
