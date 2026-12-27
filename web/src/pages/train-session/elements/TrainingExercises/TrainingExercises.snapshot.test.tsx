import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { STUB_EXERCISES } from '../stubExercises/stubExercises.constants';
import { TrainingExercises } from './TrainingExercises';
import { withLoadedSettings } from '../../../../tests-shared/withLoadedSettings';

describe('TrainingExercises', () => {
  it('matches snapshot', () => {
    const { container } = render(
      withLoadedSettings(
        <TrainingExercises exercises={STUB_EXERCISES} hasMoveTrees />,
      ),
    );
    expect(container).toMatchSnapshot();
  });
});
