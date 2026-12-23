import { useMemo } from 'react';
import { Board } from '../../elements/Board/Board';
import { linePosition } from '../../shared/linePosition/linePosition';
import { LinePrompt } from './elements/LinePrompt/LinePrompt';
import { TestDone } from './elements/TestDone/TestDone';
import { TestProgress } from './elements/TestProgress/TestProgress';
import { STUB_LINES } from './elements/stubLines/stubLines.constants';
import { useTestLines } from './elements/useTestLines/useTestLines';
import './page.css';

export function DailyTestPage() {
  const { linesDone, finished, line, moves, asking, feedback, play, skip } =
    useTestLines(STUB_LINES);
  const position = useMemo(() => linePosition(moves), [moves]);

  return (
    <div className="daily-test-page">
      <div className="daily-test-page-progress">
        <TestProgress linesDone={linesDone} total={STUB_LINES.length} />
      </div>
      <div className="daily-test-page-board">
        <Board
          key={linesDone}
          position={position}
          orientation={line.side}
          animatePieces
          showMoveHints
          onMove={asking ? play : undefined}
        />
      </div>
      <section className="daily-test-page-prompt">
        {finished ? (
          <TestDone />
        ) : (
          <LinePrompt
            line={line}
            moves={moves}
            asking={asking}
            feedback={feedback}
            onSkip={skip}
          />
        )}
      </section>
    </div>
  );
}
