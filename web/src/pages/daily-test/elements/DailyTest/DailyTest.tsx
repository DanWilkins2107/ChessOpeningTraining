import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Board } from '../../../../elements/Board/Board';
import { linePosition } from '../../../../shared/linePosition/linePosition';
import { PlayLayout } from '../../../../shared/PlayLayout/PlayLayout';
import { useBoardSettings } from '../../../../shared/useBoardSettings/useBoardSettings';
import { LinePrompt } from './elements/LinePrompt/LinePrompt';
import { NothingToTest } from './elements/NothingToTest/NothingToTest';
import { SaveFailedCard } from './elements/SaveFailedCard/SaveFailedCard';
import { TestComplete } from './elements/TestComplete/TestComplete';
import { TestProgress } from './elements/TestProgress/TestProgress';
import { STUB_LINES } from './elements/stubLines/stubLines.constants';
import { useTestLines } from './elements/useTestLines/useTestLines';

// Prototype only: ?state=nothing|load_error|save_error picks a state, and
// ?line=4 opens a line.
export function DailyTest() {
  const [params] = useSearchParams();
  const state = params.get('state');
  if (state === 'load_error') throw new Error('Prototype load error');
  if (state === 'nothing') return <NothingToTest />;
  return (
    <Lines
      firstLine={Number(params.get('line') ?? 1) - 1}
      saveFails={state === 'save_error'}
    />
  );
}

type LinesProps = { firstLine: number; saveFails: boolean };

function Lines({ firstLine, saveFails }: LinesProps) {
  const [saveLock, setSaveLock] = useState<'failed' | 'busy'>();
  const [failsNext, setFailsNext] = useState(saveFails);

  const save = () => {
    if (!failsNext) return;
    setFailsNext(false);
    // Stands in for the retries running out.
    setTimeout(() => setSaveLock('failed'), 1200);
  };
  const retry = () => {
    setSaveLock('busy');
    setTimeout(() => setSaveLock(undefined), 900);
  };

  const {
    linesDone,
    finished,
    play,
    moves,
    asking,
    feedback,
    onMove,
    onGiveUp,
  } = useTestLines(STUB_LINES, firstLine, save);
  const { animatePieces, showMoveHints } = useBoardSettings();
  const position = useMemo(
    () => linePosition(moves, play.startFen),
    [moves, play.startFen],
  );

  return (
    <>
      <PlayLayout
        progress={
          <TestProgress linesDone={linesDone} total={STUB_LINES.length} />
        }
        board={
          <div style={{ position: 'relative' }}>
            <Board
              position={position}
              orientation={play.side}
              animatePieces={animatePieces}
              showMoveHints={showMoveHints}
              onMove={saveLock ? undefined : onMove}
            />
            {saveLock && (
              <SaveFailedCard busy={saveLock === 'busy'} onRetry={retry} />
            )}
          </div>
        }
        prompt={
          <LinePrompt
            play={play}
            moves={moves}
            asking={asking && !saveLock}
            feedback={feedback}
            onGiveUp={saveLock ? () => {} : onGiveUp}
          />
        }
      />
      {finished && !saveLock && <TestComplete />}
    </>
  );
}
