import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { StepPreview } from './StepPreview';

describe('StepPreview', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <StepPreview fen="4k3/8/8/8/8/8/8/4K3 w - - 0 1" side="white" />,
    );
    expect(container).toMatchSnapshot();
  });
});
