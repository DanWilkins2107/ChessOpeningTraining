import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CloudIcon } from './CloudIcon';

describe('CloudIcon', () => {
  it('matches snapshot', () => {
    const { container } = render(<CloudIcon className="icon" />);
    expect(container).toMatchSnapshot();
  });
});
