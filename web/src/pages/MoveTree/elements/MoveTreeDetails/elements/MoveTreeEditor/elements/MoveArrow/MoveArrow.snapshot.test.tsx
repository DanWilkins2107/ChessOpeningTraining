import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MoveArrow } from './MoveArrow';

describe('MoveArrow', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <MoveArrow
        fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"
        san="e4"
        orientation="white"
      />,
    );
    expect(container).toMatchSnapshot();
  });
});
