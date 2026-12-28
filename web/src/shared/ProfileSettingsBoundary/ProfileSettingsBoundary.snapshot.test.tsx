import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { LoadError, Loading } from '../../tests-shared/loadStates';
import { ProfileSettingsBoundary } from './ProfileSettingsBoundary';

describe('ProfileSettingsBoundary', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <ProfileSettingsBoundary Loading={Loading} LoadError={LoadError}>
        Settings
      </ProfileSettingsBoundary>,
    );
    expect(container).toMatchSnapshot();
  });
});
