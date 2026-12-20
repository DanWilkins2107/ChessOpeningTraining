import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MoveTreeEditor } from './MoveTreeEditor';

describe('MoveTreeEditor', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <MoveTreeEditor name="Italian" side="white" />,
    );
    expect(container).toMatchSnapshot();
  });
});
