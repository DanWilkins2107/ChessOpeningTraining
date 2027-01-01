import { useEffect, useRef } from 'react';
import { Button } from '../../../../../../../../../../../../../../shared/Button/Button';
import type { Side } from '../../../../../../../../../../../../../../shared/Side/Side';
import { StepLayout } from '../../shared/StepLayout/StepLayout';
import { StepBoardPreview } from '../../shared/StepBoardPreview/StepBoardPreview';
import { RemovedMoves } from './elements/RemovedMoves/RemovedMoves';
import { STUB_REMOVED_MOVES } from './elements/stubRemovedMoves/stubRemovedMoves.constants';

type ReviewStepProps = {
  treeName: string;
  titleId: string;
  side: Side;
  fen: string;
  onBack: () => void;
  onConfirm: () => void;
};

export function ReviewStep({
  treeName,
  titleId,
  side,
  fen,
  onBack,
  onConfirm,
}: ReviewStepProps) {
  const title = useRef<HTMLHeadingElement>(null);

  // The dialog is already open, so a screen reader only reads the new step if
  // focus moves to its start.
  useEffect(() => title.current!.focus(), []);

  return (
    <StepLayout
      treeName={treeName}
      titleId={titleId}
      title="These moves will be removed"
      titleRef={title}
      board={<StepBoardPreview fen={fen} side={side} />}
      actions={
        <>
          <Button disabled={false} variant="secondary" onClick={onBack}>
            Back
          </Button>
          <Button disabled={false} variant="danger" onClick={onConfirm}>
            Remove and save
          </Button>
        </>
      }
    >
      <RemovedMoves removedMoves={STUB_REMOVED_MOVES} />
    </StepLayout>
  );
}
