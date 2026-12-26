import type { EngineScore } from '../../../../shared/EngineScore/EngineScore';
import { formatScore } from '../../../../shared/formatScore/formatScore';
import { isWhiteAhead } from '../../../../shared/isWhiteAhead/isWhiteAhead';
import './EngineStatus.css';

type EngineStatusProps = {
  score: EngineScore;
  depth: number;
  maxDepth: number | null;
  searching: boolean;
};

export function EngineStatus({
  score,
  depth,
  maxDepth,
  searching,
}: EngineStatusProps) {
  const progress = maxDepth === null ? 100 : (100 * depth) / maxDepth;

  return (
    <div className="engine-status">
      <span
        className={
          isWhiteAhead(score)
            ? 'engine-status-score'
            : 'engine-status-score engine-status-score-black'
        }
      >
        {formatScore(score)}
      </span>
      <div className="engine-status-progress">
        <span className="engine-status-depth">
          Depth <strong>{depth}</strong>
          {maxDepth !== null && `/${maxDepth}`}
        </span>
        <div className="engine-status-track">
          <div
            className={
              searching
                ? 'engine-status-fill engine-status-fill-searching'
                : 'engine-status-fill'
            }
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
