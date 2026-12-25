import rook from '../pieces/bR.svg';
import './PlayProgress.css';

type PlayProgressProps = {
  tone: 'ink' | 'accent';
  heading: string;
  count: string;
  bar?: {
    /** Names the bar for screen readers. */
    label: string;
    done: number;
    total: number;
  };
};

const segmentState = (index: number, done: number) => {
  if (index < done) return 'done';
  return index === done ? 'current' : 'upcoming';
};

export function PlayProgress({ tone, heading, count, bar }: PlayProgressProps) {
  return (
    <section className="play-progress" data-tone={tone}>
      <img src={rook} alt="" className="play-progress-piece" />
      <h1 className="play-progress-heading">{heading}</h1>
      <p className="play-progress-count">{count}</p>
      {bar && (
        <div
          className="play-progress-segments"
          role="progressbar"
          aria-label={bar.label}
          aria-valuemin={0}
          aria-valuemax={bar.total}
          aria-valuenow={bar.done}
        >
          {Array.from({ length: bar.total }, (_, i) => (
            <span
              key={i}
              className="play-progress-segment"
              data-state={segmentState(i, bar.done)}
            />
          ))}
        </div>
      )}
    </section>
  );
}
