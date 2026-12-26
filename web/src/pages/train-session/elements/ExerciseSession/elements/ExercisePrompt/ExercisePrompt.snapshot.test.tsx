import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ExercisePrompt } from './ExercisePrompt';

describe('ExercisePrompt', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <ExercisePrompt
        play={{
          type: 'split',
          side: 'white',
          toPlay: [['e4', 'c5']],
          done: [['e4', 'e5']],
          missed: false,
        }}
        results={[{ side: 'white', path: ['e4', 'e5'], correct: true }]}
        moves={['e4']}
        state="asking"
        feedback={undefined}
        onShowMove={() => {}}
        onNext={() => {}}
      />,
    );
    expect(container).toMatchSnapshot();
  });
});
