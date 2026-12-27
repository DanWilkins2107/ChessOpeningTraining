import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { FolderMenu } from './FolderMenu';

function openMenu() {
  const picked: string[] = [];
  const pick = (action: string) => {
    picked.push(action);
  };
  render(
    <FolderMenu
      folderName="London"
      focus={false}
      onCreate={pick}
      onRename={() => pick('rename')}
      onDelete={() => pick('delete')}
    />,
  );
  fireEvent.click(
    screen.getByRole('button', { name: 'More actions for London' }),
  );
  return picked;
}

// jsdom never opens a popover, so nothing fires this for us, and its buttons
// count as hidden, so they're found by text.
const toggleTo = (newState: string) =>
  fireEvent(
    document.querySelector('[popover]')!,
    Object.assign(new Event('toggle'), { newState }),
  );

it.each([
  { label: 'New move tree', action: 'moveTree' },
  { label: 'New folder', action: 'folder' },
  { label: 'Rename', action: 'rename' },
  { label: 'Delete', action: 'delete' },
])('offers $label', ({ label, action }) => {
  // Given an open menu
  const picked = openMenu();

  // When an item is picked
  fireEvent.click(screen.getByText(label));

  // Then only its action runs
  expect(picked).toEqual([action]);
});

it('holds its items only while open', () => {
  // Given an open menu
  openMenu();
  toggleTo('open');
  expect(screen.getByText('Rename')).toBeInTheDocument();

  // When it closes
  toggleTo('closed');

  // Then its items go
  expect(screen.queryByText('Rename')).not.toBeInTheDocument();
});
