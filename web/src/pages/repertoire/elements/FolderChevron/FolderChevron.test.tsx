import { render } from '@testing-library/react';
import { expect, it } from 'vitest';
import { FolderChevron } from './FolderChevron';

it('points right while closed', () => {
  // Given a closed folder
  // When its chevron renders
  const { container } = render(<FolderChevron open={false} />);

  // Then it is not turned, and is hidden from screen readers
  const chevron = container.querySelector('.folder-chevron');
  expect(chevron).toHaveAttribute('aria-hidden', 'true');
  expect(chevron).not.toHaveClass('folder-chevron-open');
});

it('turns down while open', () => {
  // Given an open folder
  // When its chevron renders
  const { container } = render(<FolderChevron open />);

  // Then it is turned
  expect(container.querySelector('.folder-chevron')).toHaveClass(
    'folder-chevron-open',
  );
});
