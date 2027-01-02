import { render } from '@testing-library/react';
import { expect, it } from 'vitest';
import { CastlingPicker } from './CastlingPicker';

it('matches snapshot', () => {
  const { container } = render(
    <CastlingPicker
      fen="4k2r/8/8/8/8/8/8/R3K2R w Qk - 0 1"
      onChange={() => {}}
    />,
  );
  expect(container).toMatchSnapshot();
});
