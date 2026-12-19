import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { NameInput } from './NameInput';

function renderInput(value = '') {
  const onChange = vi.fn();
  const onCancel = vi.fn();
  render(
    <NameInput
      label="Folder name"
      value={value}
      onChange={onChange}
      onCancel={onCancel}
    />,
  );
  return { onChange, onCancel, input: screen.getByLabelText('Folder name') };
}

it('shows the value it is given', () => {
  // Given an input with a value
  const { input } = renderInput('London');

  // When it renders

  // Then it shows the value
  expect(input).toHaveValue('London');
});

it('reports what is typed', () => {
  // Given an empty input
  const { input, onChange } = renderInput();

  // When a name is typed
  fireEvent.change(input, { target: { value: 'Slav' } });

  // Then it reports the name
  expect(onChange).toHaveBeenCalledExactlyOnceWith('Slav');
});

it('cancels on Escape', () => {
  // Given an input
  const { input, onCancel } = renderInput();

  // When Escape is pressed
  fireEvent.keyDown(input, { key: 'Escape' });

  // Then it cancels
  expect(onCancel).toHaveBeenCalledOnce();
});

it('ignores other keys', () => {
  // Given an input
  const { input, onCancel } = renderInput();

  // When another key is pressed
  fireEvent.keyDown(input, { key: 'Enter' });

  // Then it doesn't cancel
  expect(onCancel).not.toHaveBeenCalled();
});

it('takes focus', () => {
  // Given an input
  const { input } = renderInput();

  // When it renders

  // Then it has focus
  expect(input).toHaveFocus();
});
