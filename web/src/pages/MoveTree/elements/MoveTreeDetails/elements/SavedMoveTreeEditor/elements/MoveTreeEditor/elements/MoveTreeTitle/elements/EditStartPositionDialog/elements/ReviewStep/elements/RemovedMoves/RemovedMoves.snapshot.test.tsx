import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { RemovedMoves } from './RemovedMoves';

describe('RemovedMoves', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <RemovedMoves
        removedMoves={[
          { move: '1. e4', lines: ['1. e4 e5', '1. e4 c5'] },
          { move: '2. Nf3', lines: ['1. d4 d5 2. Nf3'] },
        ]}
      />,
    );
    expect(container).toMatchSnapshot();
  });
});
