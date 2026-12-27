import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { RemovalMessage } from './RemovalMessage';

describe('RemovalMessage', () => {
  it.each([true, false])('matches snapshot when saved is %s', (saved) => {
    const { container } = render(
      <RemovalMessage saved={saved} removed="3. Bc4" treeName="Italian" />,
    );
    expect(container).toMatchSnapshot();
  });
});
