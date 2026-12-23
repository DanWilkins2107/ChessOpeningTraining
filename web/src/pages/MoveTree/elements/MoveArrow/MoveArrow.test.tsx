import { render } from '@testing-library/react';
import { expect, it } from 'vitest';
import { MoveArrow } from './MoveArrow';

it.each([
  ['white', 'e2', 'e4', 'translate(4.5 6.5) rotate(-90)'],
  ['black', 'e2', 'e4', 'translate(3.5 1.5) rotate(90)'],
  ['white', 'a1', 'h1', 'translate(0.5 7.5) rotate(0)'],
  ['black', 'a1', 'h1', 'translate(7.5 0.5) rotate(180)'],
] as const)('from the %s side, points %s to %s', (side, from, to, placed) => {
  const { container } = render(
    <MoveArrow from={from} to={to} orientation={side} />,
  );

  expect(container.querySelector('path')).toHaveAttribute('transform', placed);
});
