import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { FolderReveal } from './FolderReveal';

it('shows its content while open', () => {
  // Given an open reveal
  // When it renders
  const { container } = render(
    <FolderReveal open>
      <button type="button">Inside</button>
    </FolderReveal>,
  );

  // Then the content can be reached, and the reveal is shown open
  expect(screen.getByRole('button', { name: 'Inside' })).toBeInTheDocument();
  expect(container.firstChild).toHaveClass(
    'folder-reveal',
    'folder-reveal-open',
  );
});

it('hides its content from focus and screen readers while closed', () => {
  // Given a closed reveal
  // When it renders
  const { container } = render(
    <FolderReveal open={false}>
      <button type="button">Inside</button>
    </FolderReveal>,
  );

  // Then the content is inert and hidden
  const reveal = container.querySelector('.folder-reveal');
  expect(reveal).not.toHaveClass('folder-reveal-open');
  expect(reveal).toHaveAttribute('inert');
  expect(reveal).toHaveAttribute('aria-hidden', 'true');
  expect(screen.queryByRole('button')).not.toBeInTheDocument();
});
