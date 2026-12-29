import { Button } from '../../../../../../shared/Button/Button';
import type { ExercisePlay } from '../../../../../../shared/ExercisePlay/ExercisePlay';
import { LineFeedback } from '../../../../../../shared/LineFeedback/LineFeedback';
import type { LineFeedbackProps } from '../../../../../../shared/LineFeedback/LineFeedback';
import { MovesSoFar } from '../../../../../../shared/MovesSoFar/MovesSoFar';
import { PromptTitle } from '../../../../../../shared/PromptTitle/PromptTitle';
import { promptText } from '../../../../../train-session/elements/TrainingExercises/elements/ExerciseSession/elements/ExercisePrompt/elements/promptText/promptText';
import { isSplit } from '../../../../../train-session/elements/TrainingExercises/elements/ExerciseSession/shared/isSplit/isSplit';
import { FoundMoves } from '../FoundMoves/FoundMoves';

type LinePromptProps = {
  play: ExercisePlay;
  moves: string[];
  asking: boolean;
  /** On the last answer. Without any, the prompt asks for a move. */
  feedback: LineFeedbackProps | undefined;
  onGiveUp: () => void;
};

export function LinePrompt({
  play,
  moves,
  asking,
  feedback,
  onGiveUp,
}: LinePromptProps) {
  const text = promptText(play);
  const message: LineFeedbackProps = feedback ?? {
    tone: 'idle',
    text: text.question,
  };
  return (
    <>
      <PromptTitle
        side={text.sideToPlay}
        heading={text.heading}
        detail={text.detail}
      />
      <MovesSoFar moves={moves} asking={asking} />
      {isSplit(play) && (
        <FoundMoves
          found={play.done.map((path) => path[path.length - 1])}
          left={play.toPlay.length}
        />
      )}
      <LineFeedback tone={message.tone} text={message.text} />
      <Button
        variant="secondary_danger"
        disabled={false}
        aria-disabled={!asking}
        onClick={onGiveUp}
      >
        Give up
      </Button>
    </>
  );
}
