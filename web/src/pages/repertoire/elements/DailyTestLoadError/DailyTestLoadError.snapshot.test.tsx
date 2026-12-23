import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { DailyTestLoadError } from './DailyTestLoadError';

describe('DailyTestLoadError', () => {
  it('matches snapshot', () => {
    const { container } = render(<DailyTestLoadError />);
    expect(container).toMatchSnapshot();
  });
});
