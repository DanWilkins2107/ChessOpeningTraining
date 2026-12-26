import { render } from '@testing-library/react';
import { expect, it } from 'vitest';
import { MoveArrow } from './MoveArrow';

const ROOK_AND_PAWN = '4k3/8/8/8/8/8/4P3/R3K3 w - - 0 1';

it.each([
  ['white', 'e4', 'translate(4.5 6.5) rotate(-90)'],
  ['black', 'e4', 'translate(3.5 1.5) rotate(90)'],
  ['white', 'Rd1', 'translate(0.5 7.5) rotate(0)'],
  ['black', 'Rd1', 'translate(7.5 0.5) rotate(180)'],
] as const)('from the %s side, points along %s', (side, san, placed) => {
  const { container } = render(
    <MoveArrow fen={ROOK_AND_PAWN} san={san} orientation={side} />,
  );

  expect(container.querySelector('path')).toHaveAttribute('transform', placed);
});

it.each([
  ['without a move', undefined],
  ['for a move the position does not allow', 'Qh5'],
])('draws nothing %s', (_, san) => {
  const { container } = render(
    <MoveArrow fen={ROOK_AND_PAWN} san={san} orientation="white" />,
  );

  expect(container).toBeEmptyDOMElement();
});
