import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { ToolButton } from './ToolButton';

const Icon = () => <svg />;

it('is styled as dangerous only when asked', () => {
  const { rerender } = render(
    <ToolButton icon={Icon} disabled={false}>
      Tool
    </ToolButton>,
  );
  expect(screen.getByRole('button')).toHaveClass('tool-button', {
    exact: true,
  });

  rerender(
    <ToolButton icon={Icon} disabled={false} danger>
      Tool
    </ToolButton>,
  );
  expect(screen.getByRole('button')).toHaveClass(
    'tool-button',
    'tool-button-danger',
  );
});
