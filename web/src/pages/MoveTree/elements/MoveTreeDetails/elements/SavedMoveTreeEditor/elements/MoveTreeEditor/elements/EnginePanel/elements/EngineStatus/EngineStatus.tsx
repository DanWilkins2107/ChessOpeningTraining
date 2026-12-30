import type { EngineScore } from '../../../../shared/EngineScore/EngineScore';
import { formatScore } from '../../../../shared/formatScore/formatScore';
import { isWhiteAhead } from '../../../../shared/isWhiteAhead/isWhiteAhead';
import './EngineStatus.css';

type EngineStatusProps =
  | { downloadPercent: number }
  | {
      score: EngineScore;
      depth: number;
      maxDepth: number | null;
      searching: boolean;
    };

export function EngineStatus(props: EngineStatusProps) {
  const downloading = 'downloadPercent' in props;
  const progress = downloading
    ? props.downloadPercent
    : props.maxDepth === null
      ? 100
      : (100 * props.depth) / props.maxDepth;

  return (
    <div className="engine-status">
      <span
        className={
          downloading || isWhiteAhead(props.score)
            ? 'engine-status-score'
            : 'engine-status-score engine-status-score-black'
        }
      >
        {downloading ? `${progress}%` : formatScore(props.score)}
      </span>
      <div className="engine-status-progress">
        <span className="engine-status-depth">
          {downloading ? (
            'Downloading engine'
          ) : (
            <>
              Depth <strong>{props.depth}</strong>
              {props.maxDepth !== null && `/${props.maxDepth}`}
            </>
          )}
        </span>
        <div
          className="engine-status-track"
          role={downloading ? 'progressbar' : undefined}
          aria-label={downloading ? 'Downloading engine' : undefined}
          aria-valuenow={downloading ? progress : undefined}
        >
          <div
            className={
              !downloading && props.searching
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
