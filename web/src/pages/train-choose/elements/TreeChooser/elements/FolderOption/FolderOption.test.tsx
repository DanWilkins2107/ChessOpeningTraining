import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { buildMoveTreeFolder } from '../../../../../../shared/MoveTreeFolder/MoveTreeFolder.builder.test';
import { buildMoveTreeSummary } from '../../../../../../shared/MoveTreeSummary/MoveTreeSummary.builder.test';
import { FolderOption } from './FolderOption';

const sicilian = buildMoveTreeFolder({ id: 'f1', name: 'Sicilian' });
const open = buildMoveTreeFolder({ id: 'f2', name: 'Open', parent_id: 'f1' });
const dragon = buildMoveTreeSummary({
  id: 't1',
  name: 'Dragon',
  folder_id: 'f1',
});
const najdorf = buildMoveTreeSummary({
  id: 't2',
  name: 'Najdorf',
  folder_id: 'f2',
});

const renderFolderOption = (
  chosen: string[],
  moveTrees = [dragon, najdorf],
) => {
  const onToggle = vi.fn();
  render(
    <FolderOption
      folder={sicilian}
      folders={[sicilian, open]}
      moveTrees={moveTrees}
      learnedPercents={new Map([['t1', 46]])}
      chosen={new Set(chosen)}
      onToggle={onToggle}
    />,
  );
  return onToggle;
};

const tick = (name = 'All of Sicilian') =>
  screen.getByRole('checkbox', { name });

it('starts closed, and opens to its folders and move trees', () => {
  // Given a closed folder
  renderFolderOption([]);
  expect(screen.getAllByRole('checkbox')).toEqual([tick()]);

  // When it is opened
  fireEvent.click(screen.getByRole('button', { name: 'Sicilian' }));

  // Then its own folder and tree show, with the inner folder still closed
  expect(screen.getByRole('button', { name: 'Open' })).toBeInTheDocument();
  expect(
    screen.getByRole('checkbox', { name: /Dragon.*46%/ }),
  ).toBeInTheDocument();
  expect(
    screen.queryByRole('checkbox', { name: /Najdorf/ }),
  ).not.toBeInTheDocument();
});

it('toggles every move tree inside it, at any depth', () => {
  // Given a folder with a tree of its own and one in an inner folder
  const onToggle = renderFolderOption([]);

  // When it is ticked
  fireEvent.click(tick());

  // Then it asks to toggle both
  expect(onToggle).toHaveBeenCalledExactlyOnceWith([dragon, najdorf]);
});

it('says how many are chosen when only some are', () => {
  // Given one of its two trees chosen
  // When it renders
  renderFolderOption(['t2']);

  // Then it is part ticked, with the count in its name and beside it
  const partTick = tick('All of Sicilian, 1 of 2 chosen');
  expect(partTick).toBePartiallyChecked();
  expect(partTick).not.toBeChecked();
  expect(partTick.parentElement).toHaveTextContent('1 of 2');
});

it.each([
  ['none', [], false],
  ['all', ['t1', 't2'], true],
])('shows no count when %s are chosen', (_, chosen, checked) => {
  // Given none or all of its trees chosen
  // When it renders
  renderFolderOption(chosen);

  // Then the box alone says so
  expect(tick()).toHaveProperty('checked', checked);
  expect(tick()).not.toBePartiallyChecked();
  expect(tick().parentElement).toHaveTextContent(/^$/);
});

it('cannot be ticked while it holds no move trees', () => {
  // Given a folder with no trees at any depth
  // When it renders
  renderFolderOption([], []);

  // Then its box is off and unticked
  expect(tick()).toBeDisabled();
  expect(tick()).not.toBeChecked();
});
