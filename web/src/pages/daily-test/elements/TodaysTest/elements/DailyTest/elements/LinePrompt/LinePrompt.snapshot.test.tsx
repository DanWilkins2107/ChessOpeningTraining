import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Side } from '../../../../../../../../shared/Side/Side';
import { START_FEN } from '../../../../../../../../tests-shared/startPosition';
import { LinePrompt } from './LinePrompt';

describe('LinePrompt', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <LinePrompt
        play={{
          type: 'split',
          side: Side.White,
          startFen: START_FEN,
          toPlay: ['e5', 'c5', 'e6', 'c6'].map((reply) => ['e4', reply]),
          done: [],
          missed: false,
        }}
        missedPaths={[]}
        moves={['e4']}
        asking
        feedback={undefined}
        onGiveUp={() => {}}
      />,
    );
    expect(container).toMatchSnapshot();
  });
});
