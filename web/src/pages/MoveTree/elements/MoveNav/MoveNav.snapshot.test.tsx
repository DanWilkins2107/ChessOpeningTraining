import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MoveNav } from './MoveNav';

describe('MoveNav', () => {
  it('matches snapshot', () => {
    const noop = () => {};
    const { container } = render(
      <MoveNav
        canBack={false}
        canForward
        onToStart={noop}
        onBack={noop}
        onForward={noop}
        onToEnd={noop}
      />,
    );
    expect(container).toMatchSnapshot();
  });
});
