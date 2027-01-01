import { Button } from '../../../../../../../../shared/Button/Button';
import { FoundMoves } from '../../../../../../../../shared/FoundMoves/FoundMoves';
import { isSplit } from '../../../../../../../../shared/isSplit/isSplit';
import { promptText } from '../../../../../../../../shared/promptText/promptText';
import { LineFeedback } from '../../../../../../../../shared/LineFeedback/LineFeedback';
import type { LineFeedbackProps } from '../../../../../../../../shared/LineFeedback/LineFeedback';
import { PromptTitle } from '../../../../../../../../shared/PromptTitle/PromptTitle';
import { MovesSoFar } from '../../../../../../../../shared/MovesSoFar/MovesSoFar';
import type { ExercisePlay } from '../../../../../../../../shared/ExercisePlay/ExercisePlay';

type LinePromptProps = {
  play: ExercisePlay;
  missedPaths: string[][];
  moves: string[];
  asking: boolean;
  feedback: LineFeedbackProps | undefined;
  onGiveUp: () => void;
};

export function LinePrompt({
  play,
  missedPaths,
  moves,
  asking,
  feedback,
  onGiveUp,
}: LinePromptProps) {
  const { sideToPlay, heading, detail, question } = promptText(play);
  return (
    <>
      <PromptTitle side={sideToPlay} heading={heading} detail={detail} />
      <MovesSoFar moves={moves} asking={asking} />
      {isSplit(play) && (
        <FoundMoves
          results={play.done.map((path) =>
            missedPaths.includes(path) ? { path, correct: false } : { path },
          )}
          left={play.toPlay.length}
        />
      )}
      <LineFeedback
        tone={feedback?.tone ?? 'idle'}
        text={feedback?.text ?? question}
      />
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
