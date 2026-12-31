import { useMemo } from 'react';
import { Board } from '../../../../elements/Board/Board';
import { linePosition } from '../../../../shared/linePosition/linePosition';
import { PlayLayout } from '../../../../shared/PlayLayout/PlayLayout';
import { useBoardSettings } from '../../../../shared/useBoardSettings/useBoardSettings';
import { LinePrompt } from './elements/LinePrompt/LinePrompt';
import { TestComplete } from './elements/TestComplete/TestComplete';
import { TestProgress } from './elements/TestProgress/TestProgress';
import { STUB_LINES } from './elements/stubLines/stubLines.constants';
import { useTestLines } from './elements/useTestLines/useTestLines';

export function DailyTest() {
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
  } = useTestLines(STUB_LINES);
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
          <Board
            position={position}
            orientation={play.side}
            animatePieces={animatePieces}
            showMoveHints={showMoveHints}
            onMove={onMove}
          />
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
      {finished && <TestComplete />}
    </>
  );
}
