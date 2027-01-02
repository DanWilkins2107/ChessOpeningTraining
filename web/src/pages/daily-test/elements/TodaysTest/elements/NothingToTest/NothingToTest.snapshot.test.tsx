import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import { withLoadedSettings } from '../../../../../../tests-shared/withLoadedSettings';
import { NothingToTest } from './NothingToTest';

describe('NothingToTest', () => {
  it('matches snapshot', () => {
    const { container } = render(withLoadedSettings(<NothingToTest />), {
      wrapper: MemoryRouter,
    });
    expect(container).toMatchSnapshot();
  });
});
