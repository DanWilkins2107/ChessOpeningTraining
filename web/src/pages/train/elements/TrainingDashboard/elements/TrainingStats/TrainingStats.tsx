import './TrainingStats.css';

type TrainingStatsProps = {
  moves: number[];
  // null: no moves trained.
  accuracy: number | null;
  streakDays: number;
  // null: no test finished that day.
  scores: (number | null)[];
};

const sum = (values: number[]) => values.reduce((a, b) => a + b, 0);

export function TrainingStats({
  moves,
  accuracy,
  streakDays,
  scores,
}: TrainingStatsProps) {
  const finished = scores.filter((score) => score !== null);
  return (
    <dl className="training-stats">
      <div>
        <dt>Moves trained</dt>
        <dd>{sum(moves)}</dd>
      </div>
      <div>
        <dt>Move accuracy</dt>
        <dd>{accuracy === null ? '–' : `${accuracy}%`}</dd>
      </div>
      <div>
        <dt>Training streak</dt>
        <dd>{streakDays === 1 ? '1 day' : `${streakDays} days`}</dd>
      </div>
      <div>
        <dt>Average score</dt>
        <dd>
          {finished.length === 0
            ? '–'
            : `${Math.round(sum(finished) / finished.length)}%`}
        </dd>
      </div>
      <div>
        <dt>Tests completed</dt>
        <dd>{finished.length}</dd>
      </div>
    </dl>
  );
}
