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
  const { linesDone, finished, line, moves, asking, feedback, play, giveUp } =
    useTestLines(STUB_LINES);
  const { animatePieces, showMoveHints } = useBoardSettings();
  const position = useMemo(() => linePosition(moves), [moves]);

  return (
    <>
      <PlayLayout
        progress={
          <TestProgress linesDone={linesDone} total={STUB_LINES.length} />
        }
        board={
          <Board
            position={position}
            orientation={line.side}
            animatePieces={animatePieces}
            showMoveHints={showMoveHints}
            onMove={play}
          />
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
      {finished && <TestComplete />}
    </>
  );
}
