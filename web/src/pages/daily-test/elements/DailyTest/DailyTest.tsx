import { useMemo } from 'react';
import { Board } from '../../../../elements/Board/Board';
import { linePosition } from '../../../../shared/linePosition/linePosition';
import { PlayLayout } from '../../../../shared/PlayLayout/PlayLayout';
import { SaveAlert } from '../../../../shared/SaveAlert/SaveAlert';
import { useBoardSettings } from '../../../../shared/useBoardSettings/useBoardSettings';
import { LinePrompt } from './elements/LinePrompt/LinePrompt';
import { TestComplete } from './elements/TestComplete/TestComplete';
import { TestProgress } from './elements/TestProgress/TestProgress';
import { STUB_LINES } from '../../shared/stubLines/stubLines.constants';
import { useTestLines } from './elements/useTestLines/useTestLines';

type DailyTestProps = {
  saveFailure?: { busy: boolean; onRetry: () => void };
};

export function DailyTest({ saveFailure }: DailyTestProps) {
  const { linesDone, finished, line, moves, asking, feedback, play, giveUp } =
    useTestLines(STUB_LINES, !!saveFailure);
  const { animatePieces, showMoveHints } = useBoardSettings();
  const position = useMemo(() => linePosition(moves), [moves]);

  return (
    <>
      <PlayLayout
        progress={
          <TestProgress linesDone={linesDone} total={STUB_LINES.length} />
        }
        board={
          <>
            <Board
              key={saveFailure ? 'locked' : 'playable'}
              position={position}
              orientation={line.side}
              animatePieces={animatePieces}
              showMoveHints={showMoveHints}
              onMove={saveFailure ? undefined : play}
            />
            {saveFailure && (
              <SaveAlert
                latest="answers"
                busy={saveFailure.busy}
                onRetry={saveFailure.onRetry}
              />
            )}
          </>
        }
        prompt={
          <LinePrompt
            line={line}
            moves={moves}
            asking={asking}
            feedback={feedback}
            onGiveUp={giveUp}
          />
        }
      />
      {finished && !saveFailure && <TestComplete />}
    </>
  );
}
