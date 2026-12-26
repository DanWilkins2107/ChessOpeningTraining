import { act, render, screen, waitFor, within } from '@testing-library/react';
import { expect, it } from 'vitest';
import { TextInput } from '../TextInput/TextInput';
import { PasswordChecklist } from './PasswordChecklist';

function renderFocused(password: string) {
  render(
    <>
      <TextInput
        label="Password"
        name="password"
        type="password"
        autoComplete="new-password"
      />
      <PasswordChecklist password={password} />
    </>,
  );
  act(() => screen.getByLabelText('Password').focus());
}

const rules = () =>
  within(screen.getByRole('list', { name: 'Password needs' }))
    .getAllByRole('listitem')
    .map((item) => item.textContent);

it('lists every rule as not yet done for an empty password', () => {
  // Given no password yet

  // When the field is focused
  renderFocused('');

  // Then every rule is listed, none done
  expect(rules()).toEqual([
    'At least 8 characters',
    'A lowercase letter',
    'An uppercase letter',
    'A number',
    'A symbol',
  ]);
});

it('marks the rules a password meets as done', () => {
  // Given a password with only lowercase letters and a number, 8 long
  const password = 'abcdefg1';

  // When the field is focused
  renderFocused(password);

  // Then just those rules are done
  expect(rules()).toEqual([
    'At least 8 characters (done)',
    'A lowercase letter (done)',
    'An uppercase letter',
    'A number (done)',
    'A symbol',
  ]);
});

it('hides the rules once the password loses focus', async () => {
  // Given a focused password field
  renderFocused('');

  // When it loses focus
  act(() => screen.getByLabelText('Password').blur());

  // Then the rules are closed, for screen readers too
  await waitFor(() =>
    expect(screen.queryByRole('list')).not.toBeInTheDocument(),
  );
});
