import './TrainingStats.css';

type TrainingStatsProps = {
  moves: number[];
  // null: no test finished that day.
  scores: (number | null)[];
};

const sum = (values: number[]) => values.reduce((a, b) => a + b, 0);

export function TrainingStats({ moves, scores }: TrainingStatsProps) {
  const finished = scores.filter((score) => score !== null);
  return (
    <dl className="training-stats">
      <div>
        <dt>Total moves trained</dt>
        <dd>{sum(moves)}</dd>
      </div>
      <div>
        <dt>Average score</dt>
        <dd>
          {finished.length === 0
            ? '–'
            : `${Math.round(sum(finished) / finished.length)}%`}
        </dd>
      </div>
    </dl>
  );
}
