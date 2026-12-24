import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { expect, it } from 'vitest';
import { buildRepertoireMoveTree } from '../../../../../../shared/RepertoireMoveTree/RepertoireMoveTree.builder.test';
import { FolderChildren } from './FolderChildren';

it("lists the folder's move trees", () => {
  // Given a folder holding one move tree
  const jobava = buildRepertoireMoveTree({
    id: 'e5f6',
    name: 'Jobava',
    folder_id: 'a4f1',
  });

  // When its children render
  render(<FolderChildren id="kids" folderId="a4f1" moveTrees={[jobava]} />, {
    wrapper: MemoryRouter,
  });

  // Then the list carries the id and links to the tree
  const list = screen.getByRole('list');
  expect(list).toHaveAttribute('id', 'kids');
  expect(list).toContainElement(screen.getByRole('link', { name: /Jobava/ }));
});

it('says so when there are no move trees', () => {
  // Given an empty folder
  // When its children render
  render(<FolderChildren id="kids" folderId="a4f1" moveTrees={[]} />);

  // Then it says there are none yet
  expect(screen.getByRole('listitem')).toHaveTextContent('No move trees yet');
});
