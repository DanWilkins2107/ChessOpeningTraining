import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { move } from '../../../../../../../../../../../../../../../../../../tests-shared/moveNode';
import { RemoveLineOption } from './RemoveLineOption';

const renderOption = (line: string[], disabled = false) => {
  const onChange = vi.fn();
  const { container } = render(
    <RemoveLineOption
      source={{
        name: 'Italian Game',
        side: 'white',
        startFen: null,
        folderId: null,
        moves: [move('e4', move('e5'), move('c5', move('Nf3')))],
        line,
      }}
      checked={false}
      disabled={disabled}
      onChange={onChange}
    />,
  );
  return { container, onChange };
};

const removeSwitch = () =>
  screen.getByRole('switch', {
    name: 'Remove this line from existing move tree',
  });

it.each([
  [['e4', 'e5'], 'Removes 1... e5.'],
  [['e4', 'c5'], 'Moves 1... c5 and the move after to the new tree.'],
  [
    ['e4'],
    'Moves 1. e4 and the 3 moves after to the new tree. The existing tree will be empty.',
  ],
])('says what goes when removing %j', (line, hint) => {
  const { container } = renderOption(line);

  expect(container.querySelector('p')?.textContent).toBe(hint);
});

it('switches on', () => {
  const { onChange } = renderOption(['e4']);

  fireEvent.click(removeSwitch());

  expect(onChange).toHaveBeenCalledExactlyOnceWith(true);
});

it("can't be switched while disabled", () => {
  renderOption(['e4'], true);

  expect(removeSwitch()).toBeDisabled();
});
