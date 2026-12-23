import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { TrainingLayout } from './TrainingLayout';

describe('TrainingLayout', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <TrainingLayout
        board="Board"
        prompt="Prompt"
        feedback="Feedback"
        progress="Progress"
        moves="Moves"
        actions="Actions"
      />,
    );
    expect(container).toMatchSnapshot();
  });
});
