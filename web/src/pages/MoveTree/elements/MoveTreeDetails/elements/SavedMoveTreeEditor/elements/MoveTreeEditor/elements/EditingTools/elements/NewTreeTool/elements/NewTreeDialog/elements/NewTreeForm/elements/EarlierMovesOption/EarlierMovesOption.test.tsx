import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { move } from '../../../../../../../../../../../../../../../../../../tests-shared/moveNode';
import { BLACK_MOVE_4_FEN } from '../../../../../../../../../../../../../../../../../../tests-shared/startPosition';
import { EarlierMovesOption } from './EarlierMovesOption';

const renderEarlierMovesOption = (
  checked: boolean,
  startFen: string | null = null,
  disabled = false,
) => {
  const onChange = vi.fn();
  render(
    <EarlierMovesOption
      source={{
        name: 'Italian Game',
        side: 'white',
        startFen,
        folderId: null,
        moves: [move('Nf6', move('d4'))],
        line: ['Nf6', 'd4'],
      }}
      checked={checked}
      disabled={disabled}
      onChange={onChange}
    />,
  );
  return onChange;
};

const includeSwitch = () =>
  screen.getByRole('switch', { name: 'Include earlier moves' });

it.each([
  [true, null, 'Starts at move 1 and includes the moves to 1... d4.'],
  [true, BLACK_MOVE_4_FEN, 'Starts at move 4 and includes the moves to 5. d4.'],
  [false, BLACK_MOVE_4_FEN, 'Starts from the position after 5. d4.'],
])(
  'says where the new tree starts: on %s, start FEN %s',
  (checked, startFen, hint) => {
    renderEarlierMovesOption(checked, startFen);

    expect(includeSwitch()).toHaveAccessibleDescription(hint);
  },
);

it('switches off', () => {
  const onChange = renderEarlierMovesOption(true);

  fireEvent.click(includeSwitch());

  expect(onChange).toHaveBeenCalledExactlyOnceWith(false);
});

it("can't be switched while disabled", () => {
  renderEarlierMovesOption(true, null, true);

  expect(includeSwitch()).toBeDisabled();
});
