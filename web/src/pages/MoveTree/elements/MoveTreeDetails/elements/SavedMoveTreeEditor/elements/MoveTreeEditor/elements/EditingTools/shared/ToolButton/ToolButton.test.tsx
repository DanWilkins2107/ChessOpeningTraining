import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { DeleteIcon } from '../../elements/DeleteIcon/DeleteIcon';
import { ToolButton } from './ToolButton';

it('is styled as dangerous only when asked', () => {
  const { rerender } = render(
    <ToolButton icon={DeleteIcon} disabled={false}>
      Tool
    </ToolButton>,
  );
  expect(screen.getByRole('button')).toHaveClass('tool-button', {
    exact: true,
  });

  rerender(
    <ToolButton icon={DeleteIcon} disabled={false} danger>
      Tool
    </ToolButton>,
  );
  expect(screen.getByRole('button')).toHaveClass(
    'tool-button',
    'tool-button-danger',
  );
});
