import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ProfileSettingsLoading } from './ProfileSettingsLoading';

describe('ProfileSettingsLoading', () => {
  it('matches snapshot', () => {
    const { container } = render(<ProfileSettingsLoading />);
    expect(container).toMatchSnapshot();
  });
});
