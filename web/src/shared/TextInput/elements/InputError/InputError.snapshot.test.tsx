import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { InputError } from './InputError';

describe('InputError', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <InputError id="fen-error">Please enter a valid FEN.</InputError>,
    );
    expect(container).toMatchSnapshot();
  });
});
