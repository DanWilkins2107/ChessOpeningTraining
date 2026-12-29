import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import { withLoadedSettings } from '../../../../tests-shared/withLoadedSettings';
import { DailyTest } from './DailyTest';

describe('DailyTest', () => {
  it('matches snapshot', () => {
    const { container } = render(withLoadedSettings(<DailyTest />), {
      wrapper: MemoryRouter,
    });
    expect(container).toMatchSnapshot();
  });
});
