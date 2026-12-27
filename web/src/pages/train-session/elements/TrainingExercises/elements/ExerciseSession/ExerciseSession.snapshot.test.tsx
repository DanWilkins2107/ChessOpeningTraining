import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { STUB_EXERCISES } from '../../../stubExercises/stubExercises.constants';
import { ExerciseSession } from './ExerciseSession';
import { withLoadedSettings } from '../../../../../../tests-shared/withLoadedSettings';

describe('ExerciseSession', () => {
  it('matches snapshot', () => {
    const { container } = render(
      withLoadedSettings(<ExerciseSession exercises={STUB_EXERCISES} />),
    );
    expect(container).toMatchSnapshot();
  });
});
