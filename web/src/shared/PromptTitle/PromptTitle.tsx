import { KingTile } from '../KingTile/KingTile';
import type { Side } from '../Side/Side';
import './PromptTitle.css';

type PromptTitleProps = {
  side: Side;
  heading: string;
  detail: string;
};

export function PromptTitle({ side, heading, detail }: PromptTitleProps) {
  return (
    <div className="prompt-title">
      <KingTile side={side} />
      <div className="prompt-title-text">
        <h2 className="prompt-title-heading">{heading}</h2>
        <p className="prompt-title-detail" title={detail}>
          {detail}
        </p>
      </div>
    </div>
  );
}
