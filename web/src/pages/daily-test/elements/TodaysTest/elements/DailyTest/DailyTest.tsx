import { useMemo } from 'react';
import { Board } from '../../../../../../elements/Board/Board';
import { linePosition } from '../../../../../../shared/linePosition/linePosition';
import { PlayLayout } from '../../../../../../shared/PlayLayout/PlayLayout';
import { SaveFailedAlert } from '../../../../../../shared/SaveFailedAlert/SaveFailedAlert';
import { useBoardSettings } from '../../../../../../shared/useBoardSettings/useBoardSettings';
import { LinePrompt } from './elements/LinePrompt/LinePrompt';
import { TestComplete } from './elements/TestComplete/TestComplete';
import { TestProgress } from './elements/TestProgress/TestProgress';
import type { SavedProgress } from '../../shared/SavedProgress/SavedProgress';
import type { StartedTest } from '../../shared/StartedTest/StartedTest';
import { useSaveAnswer } from './elements/useSaveAnswer/useSaveAnswer';
import { useTestLines } from './elements/useTestLines/useTestLines';

type DailyTestProps = {
  test: StartedTest;
  onProgress: (progress: SavedProgress) => void;
  onViewResults: () => void;
  saveFailure?: { busy: boolean; onRetry: () => void };
};

export function DailyTest({
  test,
  onProgress,
  onViewResults,
  saveFailure,
}: DailyTestProps) {
  const saveAnswer = useSaveAnswer(test, onProgress);
  const {
    linesDone,
    finished,
    play,
    missedPaths,
    moves,
    asking,
    feedback,
    onMove,
    giveUp,
  } = useTestLines(test, saveAnswer, !!saveFailure);
  const { animatePieces, showMoveHints } = useBoardSettings();
  const position = useMemo(
    () => linePosition(moves, play.startFen),
    [moves, play.startFen],
  );

  return (
    <>
      <PlayLayout
        progress={
          <TestProgress linesDone={linesDone} total={test.lines.length} />
        }
        board={
          <>
            <Board
              key={saveFailure ? 'locked' : 'playable'}
              position={position}
              orientation={play.side}
              animatePieces={animatePieces}
              showMoveHints={showMoveHints}
              onMove={saveFailure ? undefined : onMove}
            />
            {saveFailure && (
              <SaveFailedAlert
                unsavedWork="answers"
                busy={saveFailure.busy}
                onRetry={saveFailure.onRetry}
              />
            )}
          </>
        }
        prompt={
          <LinePrompt
            play={play}
            missedPaths={missedPaths}
            moves={moves}
            asking={asking}
            feedback={feedback}
            onGiveUp={giveUp}
          />
        }
      />
      {finished && !saveFailure && (
        <TestComplete onViewResults={onViewResults} />
      )}
    </>
  );
}
