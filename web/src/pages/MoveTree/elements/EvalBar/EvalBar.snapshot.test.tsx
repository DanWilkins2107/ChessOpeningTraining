import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { EvalBar } from './EvalBar';

describe('EvalBar', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <EvalBar score={{ centipawns: 34 }} orientation="white" />,
    );
    expect(container).toMatchSnapshot();
  });
});
