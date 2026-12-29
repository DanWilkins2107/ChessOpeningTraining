import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { InputLabel } from './InputLabel';

describe('InputLabel', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <InputLabel htmlFor="fen" hidden>
        FEN
      </InputLabel>,
    );
    expect(container).toMatchSnapshot();
  });
});
