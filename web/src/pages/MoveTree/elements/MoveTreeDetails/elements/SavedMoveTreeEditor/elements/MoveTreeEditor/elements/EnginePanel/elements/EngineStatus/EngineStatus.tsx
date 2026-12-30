import type { EngineScore } from '../../../../shared/EngineScore/EngineScore';
import { formatScore } from '../../../../shared/formatScore/formatScore';
import { isWhiteAhead } from '../../../../shared/isWhiteAhead/isWhiteAhead';
import { EngineRow } from '../../shared/EngineRow/EngineRow';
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
    <EngineRow
      value={formatScore(score)}
      valueOnBlack={!isWhiteAhead(score)}
      label={
        <>
          Depth <strong>{depth}</strong>
          {maxDepth !== null && `/${maxDepth}`}
        </>
      }
      bar={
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
      }
    />
  );
}
