import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { LineFeedback } from './LineFeedback';

describe('LineFeedback', () => {
  it('matches snapshot', () => {
    const { container } = render(<LineFeedback tone="right" text="Correct" />);
    expect(container).toMatchSnapshot();
  });
});
