import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MoveTreeTitle } from './MoveTreeTitle';

describe('MoveTreeTitle', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <MoveTreeTitle
        id="e5f6"
        name="Italian"
        onDeleted={() => Promise.resolve()}
        refetch={() => Promise.resolve()}
      />,
    );
    expect(container).toMatchSnapshot();
  });
});
