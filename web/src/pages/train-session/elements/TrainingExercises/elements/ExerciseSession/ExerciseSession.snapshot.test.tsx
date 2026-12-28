import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { LINE } from '../../../../tests-shared/sessionExercises';
import { ExerciseSession } from './ExerciseSession';
import { withLoadedSettings } from '../../../../../../tests-shared/withLoadedSettings';

describe('ExerciseSession', () => {
  it('matches snapshot', () => {
    const { container } = render(
      withLoadedSettings(
        <ExerciseSession
          trees={LINE.trees}
          exercises={LINE.exercises}
          onScore={() => {}}
        />,
      ),
    );
    expect(container).toMatchSnapshot();
  });
});
