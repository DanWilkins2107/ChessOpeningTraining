import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { normaliseStartFen } from '../../../../../../../../../../shared/normaliseStartFen/normaliseStartFen';
import { FoundMoves } from './FoundMoves';

describe('FoundMoves', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <FoundMoves
        results={[
          {
            side: 'white',
            startFen: normaliseStartFen(),
            path: ['e4', 'e5'],
            correct: true,
          },
          {
            side: 'white',
            startFen: normaliseStartFen(),
            path: ['e4', 'c5'],
            correct: false,
          },
        ]}
        left={1}
      />,
    );
    expect(container).toMatchSnapshot();
  });
});
