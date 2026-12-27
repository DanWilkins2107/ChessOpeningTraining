import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { EdgeCoordinates } from './EdgeCoordinates';

describe('EdgeCoordinates', () => {
  it('matches snapshot in the corner with both', () => {
    const { container } = render(
      <EdgeCoordinates file="a" rank={1} row={7} column={0} />,
    );
    expect(container).toMatchSnapshot();
  });
});
