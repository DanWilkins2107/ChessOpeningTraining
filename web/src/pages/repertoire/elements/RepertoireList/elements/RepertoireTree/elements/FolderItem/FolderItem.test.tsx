import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { expect, it } from 'vitest';
import { buildRepertoireFolder } from '../../../../shared/RepertoireFolder/RepertoireFolder.builder.test';
import { buildRepertoireMoveTree } from '../../../../shared/RepertoireMoveTree/RepertoireMoveTree.builder.test';
import { FolderItem } from './FolderItem';
import type { RepertoireMoveTree } from '../../../../shared/RepertoireMoveTree/RepertoireMoveTree';

const londonFolder = buildRepertoireFolder({ id: 'a4f1', name: 'London' });
const jobava = buildRepertoireMoveTree({
  id: 'e5f6',
  name: 'Jobava',
  folder_id: 'a4f1',
});

function renderFolder(moveTrees: RepertoireMoveTree[]) {
  render(
    <ul>
      <FolderItem folder={londonFolder} moveTrees={moveTrees} />
    </ul>,
    { wrapper: MemoryRouter },
  );
  return screen.getByRole('button', { name: 'London' });
}

it('shows the folder name beside a folder icon, collapsed', () => {
  // Given a folder called London with a move tree
  // When its row renders
  const row = renderFolder([jobava]);

  // Then the row holds the name and the folder icon, and hides its trees
  expect(row.querySelector('.folder-tile')).toBeInTheDocument();
  expect(row).toHaveAttribute('aria-expanded', 'false');
  expect(screen.queryByRole('link')).not.toBeInTheDocument();
});

it('expands in place to list its move trees, and collapses again', () => {
  // Given a collapsed folder with a move tree
  const row = renderFolder([jobava]);

  // When the folder is clicked
  fireEvent.click(row);

  // Then its move trees are listed beneath it
  expect(row).toHaveAttribute('aria-expanded', 'true');
  const children = document.getElementById(
    row.getAttribute('aria-controls') ?? '',
  );
  const jobavaLink = screen.getByRole('link', { name: /Jobava/ });
  expect(children).toContainElement(jobavaLink);
  expect(jobavaLink).toHaveAttribute('href', '/tree/e5f6');

  // When it is clicked again
  fireEvent.click(row);

  // Then the move trees are hidden
  expect(row).toHaveAttribute('aria-expanded', 'false');
  expect(screen.queryByRole('link')).not.toBeInTheDocument();
});

it('says so when an expanded folder has no move trees', () => {
  // Given an empty folder
  const row = renderFolder([]);

  // When it is expanded
  fireEvent.click(row);

  // Then it says there are no move trees yet
  expect(screen.getByText('No move trees yet')).toBeInTheDocument();
});
