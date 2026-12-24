import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { LinePrompt } from './LinePrompt';

describe('LinePrompt', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <LinePrompt
        line={{
          name: 'Caro-Kann',
          side: 'black',
          moves: ['e4', 'c6'],
          startPly: 1,
        }}
        moves={['e4']}
        asking
        feedback={{ tone: 'idle', text: 'Play the move from your repertoire.' }}
        onReveal={() => {}}
      />,
    );
    expect(container).toMatchSnapshot();
  });
});
