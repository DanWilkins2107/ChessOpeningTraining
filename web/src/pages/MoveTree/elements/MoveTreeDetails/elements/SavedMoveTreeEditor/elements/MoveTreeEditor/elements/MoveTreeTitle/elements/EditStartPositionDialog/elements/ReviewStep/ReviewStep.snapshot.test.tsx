import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ReviewStep } from './ReviewStep';

describe('ReviewStep', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <ReviewStep
        treeName="Italian"
        titleId="title"
        side="white"
        fen="4k3/8/8/8/8/8/8/4K3 w - - 0 1"
        onBack={() => {}}
        onConfirm={() => {}}
      />,
    );
    expect(container).toMatchSnapshot();
  });
});
