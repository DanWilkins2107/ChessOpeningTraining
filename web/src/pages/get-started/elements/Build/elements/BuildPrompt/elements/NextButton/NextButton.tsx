import { Button } from '../../../../../../../../shared/Button/Button';
import type { useWalkthrough } from '../../../../shared/useWalkthrough/useWalkthrough';

type NextButtonProps = {
  walkthrough: ReturnType<typeof useWalkthrough>;
  onNext: () => void;
};

// React keeps the same button element throughout, and so its keyboard focus.
export function NextButton({
  walkthrough: { stage, playNext, startNextLine },
  onNext,
}: NextButtonProps) {
  if (stage === 'ready')
    return (
      <Button disabled={false} onClick={onNext}>
        Start training
      </Button>
    );
  if (stage === 'lineAdded')
    return (
      <Button disabled={false} onClick={startNextLine}>
        Add another reply
      </Button>
    );
  return (
    <Button
      variant="secondary"
      disabled={false}
      aria-disabled={stage === 'theirs'}
      onClick={playNext}
    >
      Play it for me
    </Button>
  );
}
