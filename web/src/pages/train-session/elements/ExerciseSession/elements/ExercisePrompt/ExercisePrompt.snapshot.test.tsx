import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { normaliseStartFen } from '../../../../../../shared/normaliseStartFen/normaliseStartFen';
import { ExercisePrompt } from './ExercisePrompt';

describe('ExercisePrompt', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <ExercisePrompt
        play={{
          type: 'line',
          side: 'white',
          startFen: normaliseStartFen(),
          toPlay: [['e4', 'e5', 'Nf3']],
          done: [],
          missed: false,
        }}
        results={[]}
        moves={['e4', 'e5']}
        state="asking"
        feedback={undefined}
        onShowMove={() => {}}
        onNext={() => {}}
      />,
    );
    expect(container).toMatchSnapshot();
  });
});
