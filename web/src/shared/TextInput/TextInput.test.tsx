import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { TextInput } from './TextInput';

function renderPassword() {
  render(
    <TextInput
      label="Password"
      name="password"
      type="password"
      autoComplete="current-password"
    />,
  );
}

it('hides the password until shown', () => {
  // Given a password field
  renderPassword();

  // When nothing is clicked

  // Then the password is hidden, with a button to show it
  expect(screen.getByLabelText('Password')).toHaveAttribute('type', 'password');
  expect(
    screen.getByRole('button', { name: 'Show password' }),
  ).toHaveTextContent('Show');
});

it('shows the password', () => {
  // Given a password field
  renderPassword();

  // When show password is clicked
  fireEvent.click(screen.getByRole('button', { name: 'Show password' }));

  // Then the password is visible, with a button to hide it
  expect(screen.getByLabelText('Password')).toHaveAttribute('type', 'text');
  expect(
    screen.getByRole('button', { name: 'Hide password' }),
  ).toHaveTextContent('Hide');
});

it('hides the password again', () => {
  // Given a shown password
  renderPassword();
  fireEvent.click(screen.getByRole('button', { name: 'Show password' }));

  // When hide password is clicked
  fireEvent.click(screen.getByRole('button', { name: 'Hide password' }));

  // Then the password is hidden
  expect(screen.getByLabelText('Password')).toHaveAttribute('type', 'password');
});

it('offers no show button for an email', () => {
  // Given an email field
  render(
    <TextInput label="Email" name="email" type="email" autoComplete="email" />,
  );

  // When nothing is clicked

  // Then there is no button to show it
  expect(screen.queryByRole('button')).not.toBeInTheDocument();
});

it('reports what is typed', () => {
  // Given a field reporting its changes
  const reported: string[] = [];
  render(
    <TextInput
      label="Password"
      name="password"
      type="password"
      autoComplete="new-password"
      onChange={(value) => reported.push(value)}
    />,
  );

  // When something is typed
  fireEvent.change(screen.getByLabelText('Password'), {
    target: { value: 'typed' },
  });

  // Then the new value is reported
  expect(reported).toEqual(['typed']);
});

it('starts with its default value', () => {
  // Given a field with a default value
  render(
    <TextInput
      label="Name"
      name="name"
      type="text"
      autoComplete="off"
      defaultValue="Italian Game"
    />,
  );

  // When it renders

  // Then it holds that value
  expect(screen.getByLabelText('Name')).toHaveValue('Italian Game');
});

it('says what is wrong with its value', () => {
  // Given a field with an error
  render(
    <TextInput
      label="FEN"
      labelHidden
      name="fen"
      type="text"
      autoComplete="off"
      error="Please enter a valid FEN."
    />,
  );

  // When it renders

  // Then the field is marked invalid and described by the error
  const field = screen.getByRole('textbox', { name: 'FEN' });
  expect(field).toBeInvalid();
  expect(field).toHaveAccessibleDescription('Please enter a valid FEN.');
  expect(screen.getByRole('alert')).toBeInTheDocument();
});

it('is not marked invalid without an error', () => {
  // Given a field without an error
  render(<TextInput label="Name" name="name" type="text" autoComplete="off" />);

  // When it renders

  // Then nothing says it is wrong
  expect(screen.getByLabelText('Name')).not.toHaveAttribute('aria-invalid');
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
});
