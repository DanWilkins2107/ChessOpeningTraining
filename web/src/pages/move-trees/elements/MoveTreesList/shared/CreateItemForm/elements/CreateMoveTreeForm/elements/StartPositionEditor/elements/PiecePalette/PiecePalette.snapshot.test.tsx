import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PIECES } from '../../../../../../../../../../../../shared/pieces/pieces.constants';
import { PiecePalette } from './PiecePalette';

describe('PiecePalette', () => {
  it.each(['white', 'black'] as const)('matches %s snapshot', (side) => {
    const { container } = render(
      <PiecePalette
        side={side}
        tool={PIECES.R}
        onGrab={() => {}}
        onTap={() => {}}
      />,
    );
    expect(container).toMatchSnapshot();
  });
});
