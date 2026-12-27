import { QueryClientProvider } from '@tanstack/react-query';
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { trainingClient } from '../../tests-shared/trainingClient';
import { TrainingExercises } from './TrainingExercises';

describe('TrainingExercises', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <QueryClientProvider client={trainingClient([])}>
        <MemoryRouter>
          <TrainingExercises />
        </MemoryRouter>
      </QueryClientProvider>,
    );
    expect(container).toMatchSnapshot();
  });
});
