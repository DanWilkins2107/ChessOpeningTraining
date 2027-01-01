import { useId, useState } from 'react';
import type { FormEvent } from 'react';
import { Button } from '../../../../../shared/Button/Button';
import { ErrorMessage } from '../../../../../shared/ErrorMessage/ErrorMessage';
import { FormColumn } from '../../../../../shared/FormColumn/FormColumn';
import { SuccessMessage } from '../../../../../shared/SuccessMessage/SuccessMessage';
import { sendFeedback } from './elements/sendFeedback/sendFeedback';
import './FeedbackForm.css';

const MAX_LENGTH = 1000;

export function FeedbackForm() {
  const id = useId();
  const [text, setText] = useState('');
  const [status, setStatus] = useState<
    'writing' | 'sending' | 'sent' | 'error'
  >('writing');
  const sending = status === 'sending';

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    setStatus('sending');
    const { error } = await sendFeedback(text.trim());
    setStatus(error ? 'error' : 'sent');
    if (!error) setText('');
  }

  if (status === 'sent') {
    return (
      <div className="feedback-sent">
        <SuccessMessage>Thanks, your suggestion has been sent.</SuccessMessage>
        <Button
          variant="secondary"
          disabled={false}
          onClick={() => setStatus('writing')}
        >
          Suggest something else
        </Button>
      </div>
    );
  }

  return (
    <FormColumn onSubmit={submit}>
      <div className="feedback-field">
        <label className="feedback-label" htmlFor={id}>
          What would make ChessTrees better?
        </label>
        <textarea
          id={id}
          className="feedback-input"
          rows={6}
          maxLength={MAX_LENGTH}
          placeholder="Something missing, confusing or annoying…"
          value={text}
          readOnly={sending}
          onChange={(event) => setText(event.target.value)}
        />
        <p className="feedback-count">
          {text.length} / {MAX_LENGTH}
        </p>
      </div>
      {status === 'error' && (
        <ErrorMessage>
          Your suggestion wasn’t sent. Check your connection and try again.
        </ErrorMessage>
      )}
      <Button disabled={!text.trim()} aria-disabled={sending}>
        {sending ? 'Sending…' : 'Send suggestion'}
      </Button>
    </FormColumn>
  );
}
