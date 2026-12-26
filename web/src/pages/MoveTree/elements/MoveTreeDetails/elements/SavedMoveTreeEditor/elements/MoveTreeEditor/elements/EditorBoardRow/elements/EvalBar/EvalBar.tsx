import { Side } from '../../../../../../../../../../../../shared/Side/Side';
import type { EngineScore } from '../../../../shared/EngineScore/EngineScore';
import { formatScore } from '../../../../shared/formatScore/formatScore';
import { isWhiteAhead } from '../../../../shared/isWhiteAhead/isWhiteAhead';
import { shortScore } from './elements/shortScore/shortScore';
import { whiteShare } from './elements/whiteShare/whiteShare';
import './EvalBar.css';

type EvalBarProps = { score?: EngineScore; orientation: Side };

export function EvalBar({ score, orientation }: EvalBarProps) {
  const share = score ? whiteShare(score) : 50;

  return (
    <div
      className={
        orientation === Side.White ? 'eval-bar' : 'eval-bar eval-bar-flipped'
      }
      role="meter"
      aria-label="Evaluation"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(share)}
      aria-valuetext={score && formatScore(score)}
    >
      <div className="eval-bar-white" style={{ height: `${share}%` }} />
      {score && (
        <span
          className={
            isWhiteAhead(score)
              ? 'eval-bar-score eval-bar-score-white'
              : 'eval-bar-score eval-bar-score-black'
          }
        >
          {shortScore(score)}
        </span>
      )}
    </div>
  );
}
