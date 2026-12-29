import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MoveTreeSettingsLoadError } from './MoveTreeSettingsLoadError';

describe('MoveTreeSettingsLoadError', () => {
  it('matches snapshot', () => {
    const { container } = render(<MoveTreeSettingsLoadError />);
    expect(container).toMatchSnapshot();
  });
});
