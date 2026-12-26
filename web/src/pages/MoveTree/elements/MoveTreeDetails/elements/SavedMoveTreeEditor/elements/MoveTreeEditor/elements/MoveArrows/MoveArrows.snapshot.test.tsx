import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MoveArrows } from './MoveArrows';

describe('MoveArrows', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <MoveArrows
        fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"
        lines={[
          { score: { centipawns: 34 }, moves: ['e4'] },
          { score: { centipawns: 30 }, moves: ['d4'] },
          { score: { centipawns: -20 }, moves: ['Nf3'] },
          { score: { centipawns: -200 }, moves: ['g4'] },
        ]}
        hoveredLine={1}
        orientation="white"
      />,
    );
    expect(container).toMatchSnapshot();
  });
});
