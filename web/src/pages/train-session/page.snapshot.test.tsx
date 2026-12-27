import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { TrainSession } from './page';
import { withLoadedSettings } from '../../tests-shared/withLoadedSettings';

describe('TrainSession', () => {
  it('matches snapshot', () => {
    const { container } = render(withLoadedSettings(<TrainSession />));
    expect(container).toMatchSnapshot();
  });
});
