import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { DailyTestPage } from './page';

describe('DailyTestPage', () => {
  it('matches snapshot', () => {
    const { container } = render(<DailyTestPage />, { wrapper: MemoryRouter });
    expect(container).toMatchSnapshot();
  });
});
