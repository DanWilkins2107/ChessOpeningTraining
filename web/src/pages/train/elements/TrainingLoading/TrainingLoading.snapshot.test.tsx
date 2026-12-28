import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { registerToday } from '../../tests-shared/registerToday';
import { TrainingLoading } from './TrainingLoading';

describe('TrainingLoading', () => {
  registerToday(2026, 12, 25);

  it('matches snapshot', () => {
    const { container } = render(<TrainingLoading />, {
      wrapper: MemoryRouter,
    });
    expect(container).toMatchSnapshot();
  });
});
