import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { TestProgress } from './TestProgress';

describe('TestProgress', () => {
  it('matches snapshot', () => {
    const { container } = render(<TestProgress linesDone={3} total={10} />);
    expect(container).toMatchSnapshot();
  });
});
