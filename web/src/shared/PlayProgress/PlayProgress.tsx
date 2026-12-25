import rook from '../pieces/bR.svg';
import './PlayProgress.css';

type PlayProgressProps = {
  tone: 'ink' | 'accent';
  heading: string;
  count?: string;
  /** Names the bar for screen readers. */
  label: string;
  done: number;
  total: number;
};

const segmentState = (index: number, done: number) => {
  if (index < done) return 'done';
  return index === done ? 'current' : 'upcoming';
};

export function PlayProgress({
  tone,
  heading,
  count,
  label,
  done,
  total,
}: PlayProgressProps) {
  return (
    <section className="play-progress" data-tone={tone}>
      <img src={rook} alt="" className="play-progress-piece" />
      <h1 className="play-progress-heading">{heading}</h1>
      {count && <p className="play-progress-count">{count}</p>}
      <div
        className="play-progress-segments"
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={done}
      >
        {Array.from({ length: total }, (_, i) => (
          <span
            key={i}
            className="play-progress-segment"
            data-state={segmentState(i, done)}
          />
        ))}
      </div>
    </section>
  );
}
