import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { BoardSettingsLoadError } from './BoardSettingsLoadError';

describe('BoardSettingsLoadError', () => {
  it('matches snapshot', () => {
    const { container } = render(<BoardSettingsLoadError />);
    expect(container).toMatchSnapshot();
  });
});
