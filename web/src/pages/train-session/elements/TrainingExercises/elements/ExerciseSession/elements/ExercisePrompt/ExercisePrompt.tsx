import { Button } from '../../../../../../../../shared/Button/Button';
import type { ExercisePlay } from '../../../../../../../../shared/ExercisePlay/ExercisePlay';
import { LineFeedback } from '../../../../../../../../shared/LineFeedback/LineFeedback';
import type { LineFeedbackProps } from '../../../../../../../../shared/LineFeedback/LineFeedback';
import { MovesSoFar } from '../../../../../../../../shared/MovesSoFar/MovesSoFar';
import { PromptTitle } from '../../../../../../../../shared/PromptTitle/PromptTitle';
import type { TrainedMove } from '../../../../../../../../shared/TrainedMove/TrainedMove';
import { isSplit } from '../../../../../../../../shared/isSplit/isSplit';
import { FoundMoves } from '../../../../../../../../shared/FoundMoves/FoundMoves';
import { promptText } from '../../../../../../../../shared/promptText/promptText';

type ExercisePromptProps = {
  play: ExercisePlay;
  results: TrainedMove[];
  chips: { path: string[]; correct: boolean; wrongTry?: boolean }[];
  moves: string[];
  state: 'asking' | 'paused' | 'complete';
  /** On the last answer. Without any, the prompt asks for a move. */
  feedback: LineFeedbackProps | undefined;
  onShowMove: () => void;
  onNext: () => void;
};

export function ExercisePrompt({
  play,
  results,
  chips,
  moves,
  state,
  feedback,
  onShowMove,
  onNext,
}: ExercisePromptProps) {
  const text = promptText(play);
  const complete = state === 'complete';
  const message: LineFeedbackProps = complete
    ? isSplit(play)
      ? splitFeedback(text.complete, chips)
      : resultFeedback(text.complete, results)
    : (feedback ?? { tone: 'idle', text: text.question });

  return (
    <>
      <PromptTitle
        side={text.sideToPlay}
        heading={text.heading}
        detail={text.detail}
      />
      <MovesSoFar moves={moves} asking={state === 'asking'} />
      {isSplit(play) && (
        <FoundMoves results={chips} left={play.toPlay.length} />
      )}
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
          {text.show}
        </Button>
      )}
    </>
  );
}

const splitFeedback = (
  heading: string,
  chips: ExercisePromptProps['chips'],
): LineFeedbackProps => {
  const wrong = chips.filter(({ wrongTry }) => wrongTry).length;
  const found = chips.filter(({ correct }) => correct).length;
  const total = chips.length - wrong;
  const tries = wrong === 0 ? '' : `, ${wrong} wrong`;
  return {
    tone: found === total && wrong === 0 ? 'right' : 'idle',
    text: `${heading}: ${found} of ${total} found${tries}`,
  };
};

const resultFeedback = (
  heading: string,
  results: TrainedMove[],
): LineFeedbackProps => {
  const right = results.filter(({ correct }) => correct).length;
  return {
    tone: right === results.length ? 'right' : 'idle',
    text: `${heading}: ${right} of ${results.length} right`,
  };
};
