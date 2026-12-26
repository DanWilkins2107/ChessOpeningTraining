import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MoveArrows } from './MoveArrows';

describe('MoveArrows', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <MoveArrows
        fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"
        moves={['e4', 'd4', 'Nf3', 'c4', 'g3']}
        orientation="white"
      />,
    );
    expect(container).toMatchSnapshot();
  });
});
