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

it.each([
  { label: 'New move tree', action: 'moveTree' },
  { label: 'New folder', action: 'folder' },
  { label: 'Rename', action: 'rename' },
  { label: 'Delete', action: 'delete' },
])('offers $label', ({ label, action }) => {
  // Given an open menu
  const picked = openMenu();

  // When an item is picked, by text, as jsdom never opens a popover, so its
  // buttons count as hidden
  fireEvent.click(screen.getByText(label));

  // Then only its action runs
  expect(picked).toEqual([action]);
});
