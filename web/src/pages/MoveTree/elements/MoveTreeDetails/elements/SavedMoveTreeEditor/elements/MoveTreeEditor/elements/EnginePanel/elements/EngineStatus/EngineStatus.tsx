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

function statusDetails(props: EngineStatusProps) {
  if ('downloadPercent' in props) {
    const label = 'Downloading engine';
    return {
      score: `${props.downloadPercent}%`,
      blackAhead: false,
      label,
      progress: props.downloadPercent,
      searching: false,
      trackProps: {
        role: 'progressbar',
        'aria-label': label,
        'aria-valuenow': props.downloadPercent,
      },
    };
  }

  const { score, depth, maxDepth, searching } = props;
  return {
    score: formatScore(score),
    blackAhead: !isWhiteAhead(score),
    label: (
      <>
        Depth <strong>{depth}</strong>
        {maxDepth !== null && `/${maxDepth}`}
      </>
    ),
    progress: maxDepth === null ? 100 : (100 * depth) / maxDepth,
    searching,
    trackProps: undefined,
  };
}

export function EngineStatus(props: EngineStatusProps) {
  const { score, blackAhead, label, progress, searching, trackProps } =
    statusDetails(props);

  return (
    <div className="engine-status">
      <span
        className={
          blackAhead
            ? 'engine-status-score engine-status-score-black'
            : 'engine-status-score'
        }
      >
        {score}
      </span>
      <div className="engine-status-progress">
        <span className="engine-status-depth">{label}</span>
        <div
          className="engine-status-track"
          role={trackProps?.role}
          aria-label={trackProps?.['aria-label']}
          aria-valuenow={trackProps?.['aria-valuenow']}
        >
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
