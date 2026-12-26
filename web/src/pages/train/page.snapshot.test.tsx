import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { Training } from './page';
import { registerToday } from './tests-shared/registerToday';

describe('Training', () => {
  registerToday(2026, 12, 25);

  it('matches snapshot', () => {
    const { container } = render(<Training />, { wrapper: MemoryRouter });
    expect(container).toMatchSnapshot();
  });
});
