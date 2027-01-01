import { act, fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, expect, it, vi } from 'vitest';
import { FeedbackForm } from './FeedbackForm';
import { sendFeedback } from './elements/sendFeedback/sendFeedback';

// mock-reason: nothing saves feedback yet, and the tests choose when and how sending ends.
vi.mock('./elements/sendFeedback/sendFeedback');

let finishSending: (result: { error: boolean }) => void;

beforeEach(() => {
  vi.mocked(sendFeedback)
    .mockReset()
    .mockImplementation(
      () =>
        new Promise((resolve) => {
          finishSending = resolve;
        }),
    );
  render(<FeedbackForm />);
});

const suggestion = () => screen.getByRole('textbox');
const category = (name: string) => screen.getByRole('radio', { name });
const submitButton = () => screen.getByRole('button', { name: /^Send/ });

const write = (text: string) =>
  fireEvent.change(suggestion(), { target: { value: text } });

function sendSuggestion() {
  fireEvent.click(category('New feature'));
  write('  Dark mode ');
  fireEvent.click(submitButton());
}

const sendingEnds = (result: { error: boolean }) =>
  act(async () => finishSending(result));

it('leaves focus alone when the form first opens', () => {
  // Given a new form

  // When nothing is done

  // Then focus isn't moved into it
  expect(document.body).toHaveFocus();
});

it('starts with no category picked', () => {
  // Given a new form

  // When nothing is picked

  // Then no category is assumed
  for (const radio of screen.getAllByRole('radio')) {
    expect(radio).not.toBeChecked();
  }
});

it('describes the suggestion box with its character count', () => {
  // Given a new form

  // When a suggestion is written
  write('Dark mode');

  // Then screen readers hear the count and the limit
  expect(suggestion()).toHaveAccessibleDescription('9 / 1000');
});

it('needs a category', () => {
  // Given a new form

  // When only a suggestion is written
  write('Dark mode');

  // Then it can't be sent
  expect(submitButton()).toBeDisabled();
});

it('needs more than spaces', () => {
  // Given a picked category
  fireEvent.click(category('Bug fix'));

  // When only spaces are written
  write('   ');

  // Then it can't be sent
  expect(submitButton()).toBeDisabled();
});

it.each([
  ['Improve an existing feature', 'existing_feature'],
  ['New feature', 'new_feature'],
  ['Bug fix', 'bug_fix'],
])('sends "%s" with the trimmed suggestion', (label, value) => {
  // Given a suggestion in this category
  fireEvent.click(category(label));
  write('  Dark mode ');

  // When it is sent
  fireEvent.click(submitButton());

  // Then both go, without the spaces around the text
  expect(sendFeedback).toHaveBeenCalledExactlyOnceWith({
    category: value,
    text: 'Dark mode',
  });
});

it('locks the form while sending', () => {
  // Given a suggestion being sent
  sendSuggestion();

  // When send is pressed again
  fireEvent.click(submitButton());

  // Then it isn't sent twice, and nothing can be changed
  expect(sendFeedback).toHaveBeenCalledOnce();
  expect(submitButton()).toHaveTextContent('Sending…');
  expect(suggestion()).toHaveAttribute('readonly');
  expect(category('Bug fix')).toBeDisabled();
});

it('thanks them once it is sent', async () => {
  // Given a suggestion being sent
  sendSuggestion();

  // When it arrives
  await sendingEnds({ error: false });

  // Then it says so, and focus moves on from the button that went
  expect(screen.getByRole('status')).toHaveTextContent(
    'Thanks, your suggestion has been sent.',
  );
  expect(
    screen.getByRole('button', { name: 'Suggest something else' }),
  ).toHaveFocus();
});

it('offers an empty form for another suggestion', async () => {
  // Given a sent suggestion
  sendSuggestion();
  await sendingEnds({ error: false });

  // When they suggest something else
  fireEvent.click(
    screen.getByRole('button', { name: 'Suggest something else' }),
  );

  // Then the form starts afresh, and focus moves on from the button that went
  expect(suggestion()).toHaveValue('');
  expect(category('New feature')).not.toBeChecked();
  expect(category('Improve an existing feature')).toHaveFocus();
});

it('keeps the suggestion when sending fails', async () => {
  // Given a suggestion being sent
  sendSuggestion();

  // When it fails
  await sendingEnds({ error: true });

  // Then it says so, with everything still there to send again
  expect(screen.getByRole('alert')).toHaveTextContent(
    'Your suggestion wasn’t sent.',
  );
  expect(suggestion()).toHaveValue('  Dark mode ');
  expect(category('New feature')).toBeChecked();
  expect(submitButton()).toBeEnabled();
});

it('clears the error when sending again', async () => {
  // Given a suggestion that failed to send
  sendSuggestion();
  await sendingEnds({ error: true });

  // When it is sent again
  fireEvent.click(submitButton());

  // Then the error is gone
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
});
