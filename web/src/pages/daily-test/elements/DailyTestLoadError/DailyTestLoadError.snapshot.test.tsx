import { render } from '@testing-library/react';
import { expect, it } from 'vitest';
import { DailyTestLoadError } from './DailyTestLoadError';

it('shows a daily test load error', () => {
  const { container } = render(<DailyTestLoadError />);
  expect(container).toMatchSnapshot();
});
