import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { StepLayout } from './StepLayout';

describe('StepLayout', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <StepLayout
        treeName="Italian"
        titleId="title"
        title="Edit"
        board="Board"
        error="Error"
        actions="Actions"
      >
        Fields
      </StepLayout>,
    );
    expect(container).toMatchSnapshot();
  });
});
