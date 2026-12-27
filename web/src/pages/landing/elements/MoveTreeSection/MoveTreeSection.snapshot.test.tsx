import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MoveTreeSection } from './MoveTreeSection';

describe('MoveTreeSection', () => {
  it('matches snapshot', () => {
    const { container } = render(<MoveTreeSection />);
    expect(container).toMatchSnapshot();
  });
});
