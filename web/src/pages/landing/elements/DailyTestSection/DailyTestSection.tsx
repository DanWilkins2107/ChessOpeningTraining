import type { CSSProperties } from 'react';
import type { RatingLevel } from '../../router.constants';
import { useInView } from '../../shared/useInView/useInView';
import { BoardPicture } from './elements/BoardPicture/BoardPicture';
import {
  GENERAL_TEST,
  TESTS_BY_LEVEL_PATH,
} from './elements/exampleTest/exampleTest.constants';
import './DailyTestSection.css';

const MARK_START_MS = 300;
const MARK_EVERY_MS = 130;

// The fifth and ninth, so the crosses don't line up in the two rows of five.
const MISSED_BOARDS = [4, 8];

const markDelay = (index: number) => {
  const delay = `${MARK_START_MS + index * MARK_EVERY_MS}ms`;
  // as-reason: CSSProperties doesn't know custom properties.
  return { '--mark-delay': delay } as CSSProperties;
};

export function DailyTestSection({ level }: { level?: RatingLevel }) {
  const { ref, seen } = useInView<HTMLDivElement>();
  const test = (level && TESTS_BY_LEVEL_PATH[level.path]) ?? GENERAL_TEST;

  return (
    <section className="daily-test-section">
      <h2>Take a short test every day</h2>
      <div
        ref={ref}
        role="img"
        aria-label="An example test: ten openings, endgames and puzzles, each marked right or wrong"
      >
        <div className="daily-test-boards" data-seen={seen}>
          {test.map(({ name, side, placement }, i) => (
            <div key={name} className="daily-test-item" style={markDelay(i)}>
              <div className="daily-test-board">
                <div className="daily-test-picture">
                  <BoardPicture placement={placement} side={side} />
                </div>
                <span
                  className="daily-test-mark"
                  data-correct={!MISSED_BOARDS.includes(i)}
                >
                  {MISSED_BOARDS.includes(i) ? '✕' : '✓'}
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
