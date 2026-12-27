import { useInView } from './useInView';

const LINES = [true, true, true, false, true, true, true, true, false, true];

export function DailyRun() {
  const { ref, seen } = useInView<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className="daily-run"
      data-seen={seen}
      role="img"
      aria-label="A daily test with 8 of 10 lines right"
    >
      <div className="daily-run-lines">
        {LINES.map((right, i) => (
          <span
            key={i}
            data-right={right}
            style={{ animationDelay: `${i * 160}ms` }}
          >
            {right ? '✓' : '✕'}
          </span>
        ))}
      </div>
      <p className="daily-run-score">8 of 10 today</p>
    </div>
  );
}
