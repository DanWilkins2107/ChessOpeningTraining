import { render } from '@testing-library/react';
import { expect, it } from 'vitest';
import { MoveButton } from './MoveButton';

it('reports a missing MoveList when rendering a move', () => {
  expect(() =>
    render(<MoveButton move={{ san: 'e4', line: ['e4'], label: '1. e4' }} />),
  ).toThrow('Move list buttons must be inside a MoveList');
});
