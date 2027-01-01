import { useState } from 'react';
import type { FormEvent } from 'react';
import { Button } from '../../../../../shared/Button/Button';
import { ErrorMessage } from '../../../../../shared/ErrorMessage/ErrorMessage';
import { FormColumn } from '../../../../../shared/FormColumn/FormColumn';
import { CategoryPicker } from './elements/CategoryPicker/CategoryPicker';
import { FeedbackSent } from './elements/FeedbackSent/FeedbackSent';
import { SuggestionInput } from './elements/SuggestionInput/SuggestionInput';
import { sendFeedback } from './elements/sendFeedback/sendFeedback';
import type { FeedbackCategory } from './shared/FeedbackCategory/FeedbackCategory';

export function FeedbackForm() {
  const [category, setCategory] = useState<FeedbackCategory>();
  const [text, setText] = useState('');
  const [status, setStatus] = useState<
    'writing' | 'sending' | 'sent' | 'error'
  >('writing');
  const [startedAgain, setStartedAgain] = useState(false);
  const sending = status === 'sending';

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!category || sending) return;
    setStatus('sending');
    const { error } = await sendFeedback({ category, text: text.trim() });
    setStatus(error ? 'error' : 'sent');
  }

  function startAgain() {
    setCategory(undefined);
    setText('');
    setStatus('writing');
    setStartedAgain(true);
  }

  if (status === 'sent') return <FeedbackSent onSuggestAnother={startAgain} />;

  return (
    <FormColumn onSubmit={submit}>
      <CategoryPicker
        category={category}
        disabled={sending}
        // Takes the focus the "Suggest something else" button had.
        autoFocus={startedAgain}
        onChange={setCategory}
      />
      <SuggestionInput text={text} readOnly={sending} onChange={setText} />
      {status === 'error' && (
        <ErrorMessage>
          Your suggestion wasn’t sent. Check your connection and try again.
        </ErrorMessage>
      )}
      <Button disabled={!category || !text.trim()} aria-disabled={sending}>
        {sending ? 'Sending…' : 'Send suggestion'}
      </Button>
    </FormColumn>
  );
}
