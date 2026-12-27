import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { STUB_EXERCISES } from '../stubExercises/stubExercises.constants';
import { TrainingExercises } from './TrainingExercises';

describe('TrainingExercises', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <TrainingExercises exercises={STUB_EXERCISES} hasMoveTrees />,
    );
    expect(container).toMatchSnapshot();
  });
});
