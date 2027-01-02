import { useMemo } from 'react';
import { Board } from '../../../../../../elements/Board/Board';
import type { useExercises } from '../../../../../../elements/useExercises/useExercises';
import { linePosition } from '../../../../../../shared/linePosition/linePosition';
import { PlayLayout } from '../../../../../../shared/PlayLayout/PlayLayout';
import type { TrainedMove } from '../../../../../../shared/TrainedMove/TrainedMove';
import { useBoardSettings } from '../../../../../../shared/useBoardSettings/useBoardSettings';
import { TrainingProgress } from '../../shared/TrainingProgress/TrainingProgress';
import { ExercisePrompt } from './elements/ExercisePrompt/ExercisePrompt';
import { useExerciseSession } from './elements/useExerciseSession/useExerciseSession';

type ExerciseSessionProps = ReturnType<typeof useExercises> & {
  onScore: (move: TrainedMove) => void;
};

export function ExerciseSession({
  trees,
  exercises,
  onScore,
}: ExerciseSessionProps) {
  const {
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
  } = useExerciseSession(trees, exercises, onScore);
  const { animatePieces, showMoveHints } = useBoardSettings();
  const position = useMemo(
    () => linePosition(moves, play.startFen),
    [moves, play.startFen],
  );

  return (
    <PlayLayout
      progress={<TrainingProgress trained={trained} />}
      board={
        <Board
          position={position}
          orientation={play.side}
          animatePieces={animatePieces}
          showMoveHints={showMoveHints}
          onMove={onMove}
        />
      }
      prompt={
        <ExercisePrompt
          play={play}
          results={results}
          chips={chips}
          moves={moves}
          state={state}
          feedback={feedback}
          onShowMove={onShowMove}
          onNext={onNext}
        />
      }
    />
  );
}
