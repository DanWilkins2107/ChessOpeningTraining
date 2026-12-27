import { useMemo } from 'react';
import { Board } from '../../../../../../elements/Board/Board';
import type { ExercisePlay } from '../../../../../../shared/ExercisePlay/ExercisePlay';
import { linePosition } from '../../../../../../shared/linePosition/linePosition';
import { PlayLayout } from '../../../../../../shared/PlayLayout/PlayLayout';
import { useBoardSettings } from '../../../../../../shared/useBoardSettings/useBoardSettings';
import { TrainingProgress } from '../../shared/TrainingProgress/TrainingProgress';
import { ExercisePrompt } from './elements/ExercisePrompt/ExercisePrompt';
import { useExerciseSession } from './elements/useExerciseSession/useExerciseSession';

export function ExerciseSession({ exercises }: { exercises: ExercisePlay[] }) {
  const {
    trained,
    play,
    results,
    moves,
    state,
    feedback,
    onMove,
    onShowMove,
    onNext,
  } = useExerciseSession(exercises);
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
