import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { LINE } from '../../../../tests-shared/sessionExercises';
import { ExerciseSession } from './ExerciseSession';

describe('ExerciseSession', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <ExerciseSession
        trees={LINE.trees}
        exercises={LINE.exercises}
        onScore={() => {}}
      />,
    );
    expect(container).toMatchSnapshot();
  });
});
