import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react';
import { expect, it } from 'vitest';
import { TextInput } from '../../../TextInput/TextInput';
import { usePasswordFocused } from './usePasswordFocused';

function PasswordForm() {
  const focused = usePasswordFocused();
  return (
    <form>
      <TextInput label="Email" name="email" type="email" autoComplete="email" />
      <TextInput
        label="Password"
        name="password"
        type="password"
        autoComplete="new-password"
      />
      <output>{focused ? 'focused' : 'not focused'}</output>
      <div className="captcha">
        <iframe title="Captcha" />
      </div>
      <button type="button">Submit</button>
    </form>
  );
}

const state = () => screen.getByRole('status').textContent;
const newPasswordField = () => screen.getByLabelText('Password');
const pressTarget = () => screen.getByRole('button', { name: 'Submit' });
const focus = (element: HTMLElement) => act(() => element.focus());

function renderWithPasswordFocused() {
  render(<PasswordForm />);
  focus(newPasswordField());
}

it('starts not focused', () => {
  // Given nothing focused

  // When the form renders
  render(<PasswordForm />);

  // Then no password field is focused
  expect(state()).toBe('not focused');
});

it('is focused while a new password field is', () => {
  // Given the form
  render(<PasswordForm />);

  // When the password is focused
  focus(newPasswordField());

  // Then it says so
  expect(state()).toBe('focused');
});

it('stays focused on the Show button', () => {
  // Given the password focused
  renderWithPasswordFocused();

  // When focus moves to its Show button
  focus(screen.getByRole('button', { name: 'Show password' }));

  // Then the field still counts as focused
  expect(state()).toBe('focused');
});

it('is not focused once focus is on another field', () => {
  // Given the password focused
  renderWithPasswordFocused();

  // When focus moves to the email
  focus(screen.getByLabelText('Email'));

  // Then it is no longer focused
  expect(state()).toBe('not focused');
});

it('is not focused once the field loses focus to nothing', async () => {
  // Given the password focused
  renderWithPasswordFocused();

  // When it blurs
  act(() => newPasswordField().blur());

  // Then it is no longer focused
  await waitFor(() => expect(state()).toBe('not focused'));
});

it.each(['pointerUp', 'pointerCancel'] as const)(
  'waits for %s before following focus moved by a press',
  (end) => {
    // Given the password focused
    renderWithPasswordFocused();

    // When a press on the submit button takes the focus
    fireEvent.pointerDown(pressTarget());
    focus(pressTarget());

    // Then nothing changes until the press ends
    expect(state()).toBe('focused');
    fireEvent[end](pressTarget());
    expect(state()).toBe('not focused');
  },
);

it('waits for a tap to end, though its focus moves after pointerup', () => {
  // Given the password focused
  renderWithPasswordFocused();

  // When a tap on the submit button takes the focus
  fireEvent.pointerDown(pressTarget());
  fireEvent.pointerUp(pressTarget());
  fireEvent.mouseDown(pressTarget());
  focus(pressTarget());

  // Then nothing changes until the tap ends
  expect(state()).toBe('focused');
  fireEvent.mouseUp(pressTarget());
  expect(state()).toBe('not focused');
});

it.each([
  { from: 'Password', expected: 'focused' },
  { from: 'Email', expected: 'not focused' },
])(
  'stays $expected when the captcha takes the focus from $from',
  async ({ from, expected }) => {
    // Given a focused field
    render(<PasswordForm />);
    focus(screen.getByLabelText(from));

    // When the captcha takes the focus
    focus(screen.getByTitle('Captcha'));
    await act(() => new Promise((resolve) => setTimeout(resolve)));

    // Then nothing changes, so the captcha doesn't move
    expect(state()).toBe(expected);
  },
);
