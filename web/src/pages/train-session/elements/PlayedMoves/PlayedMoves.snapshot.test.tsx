import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PlayedMoves } from './PlayedMoves';

describe('PlayedMoves', () => {
  it('matches snapshot', () => {
    const { container } = render(<PlayedMoves moves={['e4', 'e5', 'Nf3']} />);
    expect(container).toMatchSnapshot();
  });
});
