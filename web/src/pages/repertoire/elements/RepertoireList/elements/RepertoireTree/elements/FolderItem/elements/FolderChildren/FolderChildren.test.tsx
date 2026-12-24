import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { FolderChildren } from './FolderChildren';

it('lists its children', () => {
  // Given a folder holding one row
  // When its children render
  render(
    <FolderChildren id="kids" folderId="a4f1">
      <li>Jobava</li>
    </FolderChildren>,
  );

  // Then the list carries the id and holds only that row
  expect(screen.getByRole('list')).toHaveAttribute('id', 'kids');
  expect(screen.getByRole('listitem')).toHaveTextContent('Jobava');
});

it('says so when there is nothing to list', () => {
  // Given an empty folder, with no row being named and no subfolders
  // When its children render
  render(
    <FolderChildren id="kids" folderId="a4f1">
      {undefined}
      {[]}
    </FolderChildren>,
  );

  // Then it says the folder is empty
  expect(screen.getByRole('listitem')).toHaveTextContent('Empty folder');
});
