import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { StartPositionPreview } from './StartPositionPreview';

describe('StartPositionPreview', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <StartPositionPreview
        fen="4k3/8/8/8/8/8/P7/4K3 w - - 0 1"
        side="black"
      />,
    );
    expect(container).toMatchSnapshot();
  });
});
