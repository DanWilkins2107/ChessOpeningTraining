import { useEffect, useMemo, useState } from 'react';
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

// Long enough to see the last move land and the result.
const LEAVE_AFTER_MS = 1500;

type TrainProps = {
  level: RatingLevel;
  tree: ReadyMadeMoveTree;
  onNext: () => void;
};

export function Train({ level, tree, onNext }: TrainProps) {
  const [params] = useSearchParams();
  const asked = params.get('wording');
  const words = WORDING[asked === 'b' || asked === 'c' ? asked : 'a'];
  const [planned] = useState(() => exercisesFor(tree, level));
  const [exercises] = useState(() => planned.map(({ play }) => play));
  const session = useExerciseSession(exercises);
  const { index, play, moves, state } = session;
  const position = useMemo(
    () => linePosition(moves, play.startFen),
    [moves, play.startFen],
  );
  const last = index === exercises.length - 1;
  const next = planned[index + 1]?.kind;
  const complete = state === 'complete';
  const finished = last && complete;

  // The last exercise has no button: it goes straight on to signing up.
  useEffect(() => {
    if (!finished) return;
    const timer = setTimeout(onNext, LEAVE_AFTER_MS);
    return () => clearTimeout(timer);
  }, [finished, onNext]);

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
            onNext={session.onNext}
            hideNext={last}
            after={
              <Link to={SIGN_UP_ROUTE_PATH} className="first-training-skip">
                Skip to sign up
              </Link>
            }
            note={
              complete &&
              next &&
              next !== 'line' && (
                <p className="first-training-note">{words[next]}</p>
              )
            }
          />
        }
      />
    </div>
  );
}
