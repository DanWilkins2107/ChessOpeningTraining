import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { withLoadedSettings } from '../../../../tests-shared/withLoadedSettings';
import { TodaysTest } from './TodaysTest';

describe('TodaysTest', () => {
  it('matches snapshot', () => {
    const { container } = render(withLoadedSettings(<TodaysTest />));
    expect(container).toMatchSnapshot();
  });
});
