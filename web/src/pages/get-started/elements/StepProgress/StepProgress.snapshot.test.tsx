import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { StepProgress } from './StepProgress';

describe('StepProgress', () => {
  it('matches snapshot', () => {
    const { container } = render(<StepProgress current="build" />, {
      wrapper: MemoryRouter,
    });
    expect(container).toMatchSnapshot();
  });
});
