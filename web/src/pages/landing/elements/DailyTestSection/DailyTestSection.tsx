import type { CSSProperties } from 'react';
import { Board } from '../../../../elements/Board/Board';
import { EXAMPLE_TEST } from './elements/exampleTest/exampleTest.constants';
import { useInView } from './elements/useInView/useInView';
import './DailyTestSection.css';

const MARK_START_MS = 300;
const MARK_EVERY_MS = 130;

const markDelay = (index: number) => {
  const delay = `${MARK_START_MS + index * MARK_EVERY_MS}ms`;
  // as-reason: CSSProperties doesn't know custom properties.
  return { '--mark-delay': delay } as CSSProperties;
};

export function DailyTestSection() {
  const { ref, seen } = useInView();

  return (
    <section className="daily-test-section">
      <h2>Take a short test every day</h2>
      <div
        ref={ref}
        role="img"
        aria-label="An example test: ten openings, endgames and puzzles, each marked right or wrong"
      >
        {/* Only pictures of boards, so nothing in them takes focus. */}
        <div className="daily-test-boards" data-seen={seen} inert>
          {EXAMPLE_TEST.map(({ name, side, correct, position }, i) => (
            <div key={name} className="daily-test-item" style={markDelay(i)}>
              <div className="daily-test-board">
                <div className="daily-test-picture">
                  <Board
                    position={position}
                    orientation={side}
                    animatePieces={false}
                    showMoveHints={false}
                    hideCoordinates
                  />
                </div>
                <span className="daily-test-mark" data-correct={correct}>
                  {correct ? '✓' : '✕'}
                </span>
              </div>
              <span className="daily-test-name">{name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
