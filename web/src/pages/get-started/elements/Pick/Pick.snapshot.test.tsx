import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { Pick } from './Pick';

describe('Pick', () => {
  it('matches snapshot', () => {
    const { container } = render(<Pick level="under_800" onNext={() => {}} />, {
      wrapper: MemoryRouter,
    });
    expect(container).toMatchSnapshot();
  });
});
