import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { DailyTestPage } from './page';
import { withLoadedSettings } from '../../tests-shared/withLoadedSettings';

describe('DailyTestPage', () => {
  it('matches snapshot', () => {
    const { container } = render(withLoadedSettings(<DailyTestPage />), {
      wrapper: MemoryRouter,
    });
    expect(container).toMatchSnapshot();
  });
});
