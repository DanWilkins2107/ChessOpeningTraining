import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Board } from '../../../../elements/Board/Board';
import { Button } from '../../../../shared/Button/Button';
import { linePosition } from '../../../../shared/linePosition/linePosition';
import { otherSide } from '../../../../shared/otherSide/otherSide';
import { PlayLayout } from '../../../../shared/PlayLayout/PlayLayout';
import { PlayProgress } from '../../../../shared/PlayProgress/PlayProgress';
import { PromptTitle } from '../../../../shared/PromptTitle/PromptTitle';
import { ExercisePrompt } from '../../../train-session/elements/TrainingExercises/elements/ExerciseSession/elements/ExercisePrompt/ExercisePrompt';
import { useExerciseSession } from '../../../train-session/elements/TrainingExercises/elements/ExerciseSession/elements/useExerciseSession/useExerciseSession';
import type {
  RatingLevel,
  ReadyMadeMoveTree,
} from '../../shared/readyMadeMoveTrees/readyMadeMoveTrees.constants';
import { exercisesFor } from './exercisesFor';
import { INTRO, WORDING } from './wording';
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
  const [started, setStarted] = useState(false);
  const position = useMemo(
    () => linePosition(moves, play.startFen),
    [moves, play.startFen],
  );
  const { name, why, us } = words[planned[index].kind];
  const last = index === exercises.length - 1;
  const complete = state === 'complete';
  const theirs = play.type === 'otherColour' || play.type === 'split';

  const goOn = () => {
    if (last) return onNext();
    session.onNext();
    setStarted(false);
  };

  const skip = (
    <Link to={SIGN_UP_ROUTE_PATH} className="first-training-skip">
      Skip to sign up
    </Link>
  );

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
              after={skip}
              note={complete && <p className="first-training-reason">{us}</p>}
            />
          ) : (
            <>
              <PromptTitle
                side={theirs ? otherSide(play.side) : play.side}
                heading={name}
                detail={tree.name}
              />
              <div className="first-training-before">
                {index === 0 && (
                  <p className="first-training-reason">{INTRO}</p>
                )}
                {why && (
                  <p
                    className={
                      index === 0
                        ? 'first-training-aside'
                        : 'first-training-reason'
                    }
                  >
                    {why}
                  </p>
                )}
              </div>
              <Button disabled={false} onClick={() => setStarted(true)}>
                Start
              </Button>
              {skip}
            </>
          )
        }
      />
    </div>
  );
}
