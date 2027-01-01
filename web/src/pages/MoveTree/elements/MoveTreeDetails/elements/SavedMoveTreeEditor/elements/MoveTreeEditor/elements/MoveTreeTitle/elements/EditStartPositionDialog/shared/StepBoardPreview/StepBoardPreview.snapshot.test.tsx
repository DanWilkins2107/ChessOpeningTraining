import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { StepBoardPreview } from './StepBoardPreview';

describe('StepBoardPreview', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <StepBoardPreview fen="4k3/8/8/8/8/8/8/4K3 w - - 0 1" side="white" />,
    );
    expect(container).toMatchSnapshot();
  });
});
