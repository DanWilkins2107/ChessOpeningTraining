import { KingTile } from '../KingTile/KingTile';
import type { Side } from '../Side/Side';
import './PromptTitle.css';

type PromptTitleProps = {
  side: Side;
  heading: string;
  detail: string;
  /** For headings too long for the one line they get on phones. */
  wrap?: boolean;
};

export function PromptTitle({ side, heading, detail, wrap }: PromptTitleProps) {
  return (
    <div className="prompt-title" data-wrap={wrap}>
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
