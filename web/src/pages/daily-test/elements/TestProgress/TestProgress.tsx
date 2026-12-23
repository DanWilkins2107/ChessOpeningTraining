import rook from '../../../../shared/pieces/bR.svg';
import './TestProgress.css';

type TestProgressProps = { linesDone: number; total: number };

const segmentState = (index: number, linesDone: number) => {
  if (index < linesDone) return 'done';
  return index === linesDone ? 'current' : 'upcoming';
};

export function TestProgress({ linesDone, total }: TestProgressProps) {
  return (
    <section className="test-progress">
      <img src={rook} alt="" className="test-progress-piece" />
      <h1 className="test-progress-heading">Daily test</h1>
      <p className="test-progress-count">
        {linesDone < total
          ? `Line ${linesDone + 1} of ${total}`
          : `${total} of ${total} done`}
      </p>
      <div
        className="test-progress-segments"
        role="progressbar"
        aria-label="Lines done"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={linesDone}
      >
        {Array.from({ length: total }, (_, i) => (
          <span
            key={i}
            className="test-progress-segment"
            data-state={segmentState(i, linesDone)}
          />
        ))}
      </div>
    </section>
  );
}
