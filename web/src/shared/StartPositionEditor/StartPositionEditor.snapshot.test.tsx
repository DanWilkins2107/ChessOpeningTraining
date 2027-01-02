import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { StartPositionEditor } from './StartPositionEditor';

describe('StartPositionEditor', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <StartPositionEditor
        fen="4k3/8/8/8/8/8/P7/4K3 w - - 0 1"
        side="black"
        onChange={() => {}}
      />,
    );
    expect(container).toMatchSnapshot();
  });
});
