import { Button } from '../../../../../../shared/Button/Button';
import { LineFeedback } from '../../../../../../shared/LineFeedback/LineFeedback';
import type { LineFeedbackProps } from '../../../../../../shared/LineFeedback/LineFeedback';
import { MovesSoFar } from '../../../../../../shared/MovesSoFar/MovesSoFar';
import { PromptTitle } from '../../../../../../shared/PromptTitle/PromptTitle';
import { Side } from '../../../../../../shared/Side/Side';
import type { TrainedMove } from '../../../../../../shared/TrainedMove/TrainedMove';

type ExercisePromptProps = {
  side: Side;
  results: TrainedMove[];
  moves: string[];
  state: 'asking' | 'paused' | 'complete';
  /** On the last answer. Without any, the prompt asks for a move. */
  feedback: LineFeedbackProps | undefined;
  onShowMove: () => void;
  onNext: () => void;
};

export function ExercisePrompt({
  side,
  results,
  moves,
  state,
  feedback,
  onShowMove,
  onNext,
}: ExercisePromptProps) {
  const complete = state === 'complete';
  const message: LineFeedbackProps = complete
    ? resultFeedback(results)
    : (feedback ?? {
        tone: 'idle',
        text: 'Play the move from your repertoire.',
      });

  return (
    <>
      <PromptTitle
        side={side}
        heading="Your move"
        detail={`Play the line as ${side === Side.White ? 'White' : 'Black'}`}
      />
      <MovesSoFar moves={moves} asking={state === 'asking'} />
      <LineFeedback tone={message.tone} text={message.text} />
      {/* React keeps the same button element, and so its keyboard focus. */}
      {complete ? (
        <Button disabled={false} onClick={onNext}>
          Next exercise
        </Button>
      ) : (
        <Button
          variant="secondary"
          disabled={false}
          aria-disabled={state === 'paused'}
          onClick={onShowMove}
        >
          Show move
        </Button>
      )}
    </>
  );
}

const resultFeedback = (results: TrainedMove[]): LineFeedbackProps => {
  const right = results.filter(({ correct }) => correct).length;
  return {
    tone: right === results.length ? 'right' : 'idle',
    text: `Line complete: ${right} of ${results.length} right`,
  };
};
