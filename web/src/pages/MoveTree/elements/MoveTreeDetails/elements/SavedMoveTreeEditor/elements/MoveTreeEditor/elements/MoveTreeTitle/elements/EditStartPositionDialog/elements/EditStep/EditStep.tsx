import { useRef } from 'react';
import type { FormEvent } from 'react';
import { flushSync } from 'react-dom';
import { Button } from '../../../../../../../../../../../../../../shared/Button/Button';
import { ErrorMessage } from '../../../../../../../../../../../../../../shared/ErrorMessage/ErrorMessage';
import type { Side } from '../../../../../../../../../../../../../../shared/Side/Side';
import { StartPositionEditor } from '../../../../../../../../../../../../../../shared/StartPositionEditor/StartPositionEditor';
import { StartPositionPicker } from '../../../../../../../../../../../../../../shared/StartPositionPicker/StartPositionPicker';
import { useRefocus } from '../../../../../../../../../../../../../../shared/useRefocus/useRefocus';
import type { useStartPosition } from '../../../../../../../../../../../../../../shared/useStartPosition/useStartPosition';
import { StepLayout } from '../../shared/StepLayout/StepLayout';
import { StepBoardPreview } from '../../shared/StepBoardPreview/StepBoardPreview';

type EditStepProps = {
  treeName: string;
  titleId: string;
  side: Side;
  startPosition: ReturnType<typeof useStartPosition>;
  // Whether this is a return from the review.
  cameBack: boolean;
  onCancel: () => void;
  onUpdate: () => void;
};

export function EditStep({
  treeName,
  titleId,
  side,
  startPosition,
  cameBack,
  onCancel,
  onUpdate,
}: EditStepProps) {
  const fenInput = useRef<HTMLInputElement>(null);
  const updateButton = useRefocus(cameBack);
  const { option, fen, shownFen, problem } = startPosition;
  const settingUp = option === 'setup';

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Any error is on the page before the focus, so it's in view.
    if (flushSync(startPosition.checkCanStart)) onUpdate();
    else fenInput.current?.focus();
  }

  return (
    <form noValidate onSubmit={submit}>
      <StepLayout
        treeName={treeName}
        titleId={titleId}
        title="Edit start position"
        board={
          settingUp ? (
            <StartPositionEditor
              fen={shownFen}
              side={side}
              onChange={startPosition.setUp}
            />
          ) : (
            <StepBoardPreview fen={shownFen} side={side} />
          )
        }
        error={settingUp && problem && <ErrorMessage>{problem}</ErrorMessage>}
        actions={
          <>
            <Button disabled={false} variant="secondary" onClick={onCancel}>
              Cancel
            </Button>
            <Button ref={updateButton} disabled={startPosition.isUnchanged()}>
              Update start position
            </Button>
          </>
        }
      >
        <StartPositionPicker
          option={option}
          fen={fen}
          fenError={problem}
          fenRef={fenInput}
          onOptionChange={startPosition.pickOption}
          onFenChange={startPosition.typeFen}
        />
      </StepLayout>
    </form>
  );
}
