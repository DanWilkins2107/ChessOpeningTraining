import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MoveArrow } from './MoveArrow';

describe('MoveArrow', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <MoveArrow from="e2" to="e4" orientation="white" />,
    );
    expect(container).toMatchSnapshot();
  });
});
