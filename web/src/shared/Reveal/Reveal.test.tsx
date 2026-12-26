import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { Reveal } from './Reveal';

it('shows its content while open', () => {
  // Given an open reveal
  // When it renders
  const { container } = render(
    <Reveal open>
      <button type="button">Inside</button>
    </Reveal>,
  );

  // Then the content can be reached, and the reveal is shown open
  expect(screen.getByRole('button', { name: 'Inside' })).toBeInTheDocument();
  expect(container.firstChild).toHaveClass('reveal', 'reveal-open');
});

it('hides its content from focus and screen readers while closed', () => {
  // Given a closed reveal
  // When it renders
  const { container } = render(
    <Reveal open={false}>
      <button type="button">Inside</button>
    </Reveal>,
  );

  // Then the content is inert and hidden
  const reveal = container.querySelector('.reveal');
  expect(reveal).not.toHaveClass('reveal-open');
  expect(reveal).toHaveAttribute('inert');
  expect(reveal).toHaveAttribute('aria-hidden', 'true');
  expect(screen.queryByRole('button')).not.toBeInTheDocument();
});
