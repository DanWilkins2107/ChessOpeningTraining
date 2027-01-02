import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { DailyTestLoading } from './DailyTestLoading';

describe('DailyTestLoading', () => {
  it('matches snapshot', () => {
    const { container } = render(<DailyTestLoading />);
    expect(container).toMatchSnapshot();
  });
});
