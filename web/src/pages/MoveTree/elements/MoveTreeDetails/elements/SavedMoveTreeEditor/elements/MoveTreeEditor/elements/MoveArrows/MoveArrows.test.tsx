import { render } from '@testing-library/react';
import type { ComponentProps } from 'react';
import { expect, it } from 'vitest';
import { MoveArrows } from './MoveArrows';

const renderArrows = ({
  moves,
  orientation,
}: Pick<ComponentProps<typeof MoveArrows>, 'moves' | 'orientation'>) => {
  const { container } = render(
    <MoveArrows
      fen="4k3/8/8/8/8/8/4P3/R3K3 w - - 0 1"
      moves={moves}
      orientation={orientation}
    />,
  );
  return [...container.querySelectorAll('path')];
};

it.each([
  ['white', 'e4', 'translate(4.5 6.5) rotate(-90)'],
  ['black', 'e4', 'translate(3.5 1.5) rotate(90)'],
  ['white', 'Rd1', 'translate(0.5 7.5) rotate(0)'],
  ['black', 'Rd1', 'translate(7.5 0.5) rotate(180)'],
] as const)('from the %s side, points along %s', (orientation, san, placed) => {
  const [arrow] = renderArrows({ moves: [san], orientation });

  expect(arrow).toHaveAttribute('transform', placed);
});

it('paints the best move last, and the worse ones fainter', () => {
  const arrows = renderArrows({
    moves: ['Rd1', 'e4', 'e3'],
    orientation: 'white',
  });

  expect(arrows.map((arrow) => arrow.getAttribute('opacity'))).toEqual([
    '0.45',
    '0.65',
    '0.95',
  ]);
  expect(arrows[2]).toHaveAttribute(
    'transform',
    'translate(0.5 7.5) rotate(0)',
  );
});

it('draws nothing for a move the position does not allow', () => {
  expect(renderArrows({ moves: ['Qh5'], orientation: 'white' })).toEqual([]);
});
