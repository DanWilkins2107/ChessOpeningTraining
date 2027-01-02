import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { DailyTestSection } from './DailyTestSection';

describe('DailyTestSection', () => {
  it('matches snapshot', () => {
    const { container } = render(<DailyTestSection />);
    expect(container).toMatchSnapshot();
  });
});
