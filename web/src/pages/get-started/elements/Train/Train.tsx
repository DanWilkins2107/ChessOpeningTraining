import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Board } from '../../../../elements/Board/Board';
import { linePosition } from '../../../../shared/linePosition/linePosition';
import { PlayLayout } from '../../../../shared/PlayLayout/PlayLayout';
import { PlayProgress } from '../../../../shared/PlayProgress/PlayProgress';
import { ExercisePrompt } from '../../../train-session/elements/TrainingExercises/elements/ExerciseSession/elements/ExercisePrompt/ExercisePrompt';
import { useExerciseSession } from '../../../train-session/elements/TrainingExercises/elements/ExerciseSession/elements/useExerciseSession/useExerciseSession';
import type {
  RatingLevel,
  ReadyMadeMoveTree,
} from '../../shared/readyMadeMoveTrees/readyMadeMoveTrees.constants';
import { exercisesFor } from './exercisesFor';
import { WORDING } from './wording';
import { SIGN_UP_ROUTE_PATH } from '../../../(auth)/sign-up/router.constants';
import './Train.css';

type TrainProps = {
  level: RatingLevel;
  tree: ReadyMadeMoveTree;
  onNext: () => void;
};

export function Train({ level, tree, onNext }: TrainProps) {
  const [params] = useSearchParams();
  const words = WORDING[params.get('wording') === 'b' ? 'b' : 'a'];
  const [planned] = useState(() => exercisesFor(tree, level));
  const [exercises] = useState(() => planned.map(({ play }) => play));
  const session = useExerciseSession(exercises);
  const { index, play, moves, state } = session;
  const position = useMemo(
    () => linePosition(moves, play.startFen),
    [moves, play.startFen],
  );
  const { us } = words[planned[index].kind];
  const last = index === exercises.length - 1;
  const next = last ? undefined : words[planned[index + 1].kind];
  const complete = state === 'complete';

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
            showMoveHints
            onMove={session.onMove}
          />
        }
        prompt={
          <ExercisePrompt
            play={play}
            results={session.results}
            moves={moves}
            state={state}
            feedback={session.feedback}
            onShowMove={session.onShowMove}
            onNext={last ? onNext : session.onNext}
            nextLabel={last ? 'Finish' : 'Next exercise'}
            after={
              <Link to={SIGN_UP_ROUTE_PATH} className="first-training-skip">
                Skip to sign up
              </Link>
            }
            note={
              complete && (
                <div className="first-training-note">
                  <p className="first-training-reason">{us}</p>
                  {next && (
                    <p className="first-training-next">
                      <strong>Next: {next.name}.</strong> {next.why}
                    </p>
                  )}
                </div>
              )
            }
          />
        }
      />
    </div>
  );
}
