import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { START_FEN } from '../../../../../../tests-shared/startPosition';
import { HintArrow } from './HintArrow';

describe('HintArrow', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <HintArrow fen={START_FEN} san="e4" orientation="white" />,
    );
    expect(container).toMatchSnapshot();
  });
});
