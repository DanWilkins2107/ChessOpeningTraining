import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { move } from '../../../../../../../../../../../../../../../../../../tests-shared/moveNode';
import { RemoveFromExistingTreeOption } from './RemoveFromExistingTreeOption';

const renderOption = (
  line: string[],
  { disabled = false, includeEarlierMoves = true } = {},
) => {
  const onChange = vi.fn();
  render(
    <RemoveFromExistingTreeOption
      source={{
        name: 'Italian Game',
        side: 'white',
        startFen: null,
        folderId: null,
        moves: [move('e4', move('e5'), move('c5', move('Nf3')))],
        line,
      }}
      includeEarlierMoves={includeEarlierMoves}
      checked={false}
      disabled={disabled}
      onChange={onChange}
    />,
  );
  return onChange;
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
  renderOption(line);

  expect(removeSwitch()).toHaveAccessibleDescription(hint);
});

it('offers to remove only the later moves without the earlier ones', () => {
  renderOption(['e4', 'c5'], { includeEarlierMoves: false });

  expect(
    screen.getByRole('switch', {
      name: 'Remove later moves from existing move tree',
    }),
  ).toHaveAccessibleDescription(
    'Moves the move after 1... c5 to the new tree.',
  );
});

it('is hidden when there would be nothing to remove', () => {
  renderOption(['e4', 'e5'], { includeEarlierMoves: false });

  expect(screen.queryByRole('switch')).not.toBeInTheDocument();
});

it('switches on', () => {
  const onChange = renderOption(['e4']);

  fireEvent.click(removeSwitch());

  expect(onChange).toHaveBeenCalledExactlyOnceWith(true);
});

it("can't be switched while disabled", () => {
  renderOption(['e4'], { disabled: true });

  expect(removeSwitch()).toBeDisabled();
});
