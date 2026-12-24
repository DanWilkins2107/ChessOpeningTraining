import { Button } from '../../../../shared/Button/Button';
import { Side } from '../../../../shared/Side/Side';
import { LineFeedback } from '../../shared/LineFeedback/LineFeedback';
import type { LineFeedbackProps } from '../../shared/LineFeedback/LineFeedback';
import { PromptTitle } from '../../shared/PromptTitle/PromptTitle';
import { MovesSoFar } from './elements/MovesSoFar/MovesSoFar';
import type { TestLine } from '../../shared/TestLine/TestLine';
import './LinePrompt.css';

type LinePromptProps = {
  line: TestLine;
  moves: string[];
  asking: boolean;
  feedback: LineFeedbackProps;
  onReveal: () => void;
};

export function LinePrompt({
  line,
  moves,
  asking,
  feedback,
  onReveal,
}: LinePromptProps) {
  return (
    <>
      <div className="line-prompt-title">
        <PromptTitle
          side={line.side}
          heading={`${line.side === Side.White ? 'White' : 'Black'} to move`}
          detail={line.name}
        />
      </div>
      <MovesSoFar moves={moves} asking={asking} />
      <LineFeedback tone={feedback.tone} text={feedback.text} />
      <Button
        variant="secondary"
        disabled={false}
        aria-disabled={!asking}
        onClick={onReveal}
      >
        Reveal move
      </Button>
    </>
  );
}
