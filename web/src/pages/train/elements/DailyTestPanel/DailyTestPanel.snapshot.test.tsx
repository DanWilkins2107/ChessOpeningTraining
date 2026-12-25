import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { DailyTestPanel } from './DailyTestPanel';

describe('DailyTestPanel', () => {
  it('matches snapshot once the test is done', () => {
    const { container } = render(
      <DailyTestPanel test={{ status: 'done', score: 90 }} />,
      { wrapper: MemoryRouter },
    );
    expect(container).toMatchSnapshot();
  });
});
