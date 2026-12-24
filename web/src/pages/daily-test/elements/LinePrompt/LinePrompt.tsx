import { Button } from '../../../../shared/Button/Button';
import { Side } from '../../../../shared/Side/Side';
import { LineFeedback } from '../../shared/LineFeedback/LineFeedback';
import type { LineFeedbackProps } from '../../shared/LineFeedback/LineFeedback';
import { MovesSoFar } from './elements/MovesSoFar/MovesSoFar';
import type { TestLine } from '../../shared/TestLine/TestLine';
import './LinePrompt.css';

type LinePromptProps = {
  line: TestLine;
  moves: string[];
  asking: boolean;
  feedback: LineFeedbackProps;
  onSkip: () => void;
};

export function LinePrompt({
  line,
  moves,
  asking,
  feedback,
  onSkip,
}: LinePromptProps) {
  return (
    <>
      <div className="line-prompt-title">
        <span className="line-prompt-side" data-side={line.side} />
        <div>
          <h2 className="line-prompt-heading">
            {line.side === Side.White ? 'White' : 'Black'} to move
          </h2>
          <p className="line-prompt-name">{line.name}</p>
        </div>
      </div>
      <LineFeedback tone={feedback.tone} text={feedback.text} />
      <MovesSoFar moves={moves} asking={asking} />
      <Button
        variant="secondary"
        disabled={false}
        aria-disabled={!asking}
        onClick={onSkip}
      >
        Skip move
      </Button>
    </>
  );
}
