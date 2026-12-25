import blackKing from '../../../../../../shared/pieces/bK.svg';
import whiteKing from '../../../../../../shared/pieces/wK.svg';
import { Side } from '../../../../../../shared/Side/Side';
import './PromptTitle.css';

type PromptTitleProps = {
  side: Side;
  heading: string;
  detail: string;
};

export function PromptTitle({ side, heading, detail }: PromptTitleProps) {
  return (
    <div className="prompt-title">
      <span className="prompt-title-king">
        <img src={side === Side.White ? whiteKing : blackKing} alt="" />
      </span>
      <div className="prompt-title-text">
        <h2 className="prompt-title-heading">{heading}</h2>
        <p className="prompt-title-detail">{detail}</p>
      </div>
    </div>
  );
}
