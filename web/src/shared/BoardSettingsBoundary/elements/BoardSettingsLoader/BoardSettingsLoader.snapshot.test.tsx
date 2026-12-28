import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { withLoadedSettings } from '../../../../tests-shared/withLoadedSettings';
import { BoardSettingsLoader } from './BoardSettingsLoader';

describe('BoardSettingsLoader', () => {
  it('matches snapshot', () => {
    const { container } = render(withLoadedSettings(<BoardSettingsLoader />));
    expect(container).toMatchSnapshot();
  });
});
