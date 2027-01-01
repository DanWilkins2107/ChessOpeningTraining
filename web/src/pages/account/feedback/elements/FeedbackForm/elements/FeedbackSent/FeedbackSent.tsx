import { Button } from '../../../../../../../shared/Button/Button';
import { SuccessMessage } from '../../../../../../../shared/SuccessMessage/SuccessMessage';
import './FeedbackSent.css';

type FeedbackSentProps = { onSuggestAnother: () => void };

export function FeedbackSent({ onSuggestAnother }: FeedbackSentProps) {
  return (
    <div className="feedback-sent">
      <SuccessMessage>
        Thanks, your suggestion has been sent. We really appreciate you taking
        the time to help make ChessTrees better.
      </SuccessMessage>
      {/* Takes the focus the send button had. */}
      <Button
        variant="secondary"
        disabled={false}
        autoFocus
        onClick={onSuggestAnother}
      >
        Suggest something else
      </Button>
    </div>
  );
}
