import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ExercisePrompt } from './ExercisePrompt';

describe('ExercisePrompt', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <ExercisePrompt
        side="white"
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
