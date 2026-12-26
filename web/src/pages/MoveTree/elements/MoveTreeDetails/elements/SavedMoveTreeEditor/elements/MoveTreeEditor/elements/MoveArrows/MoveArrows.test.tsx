import { render } from '@testing-library/react';
import type { ComponentProps } from 'react';
import { expect, it } from 'vitest';
import { MoveArrows } from './MoveArrows';

const scoredLine = (san: string, centipawns = 0) => ({
  score: { centipawns },
  moves: [san],
});

const renderArrows = ({
  lines,
  hoveredLine,
  orientation = 'white',
}: Omit<ComponentProps<typeof MoveArrows>, 'fen' | 'orientation'> &
  Partial<Pick<ComponentProps<typeof MoveArrows>, 'orientation'>>) => {
  const { container } = render(
    <MoveArrows
      fen="4k3/8/8/8/8/8/4P3/R3K3 w - - 0 1"
      lines={lines}
      hoveredLine={hoveredLine}
      orientation={orientation}
    />,
  );
  return [...container.querySelectorAll('path')];
};

const attributes = (arrows: Element[], name: string) =>
  arrows.map((arrow) => arrow.getAttribute(name));

const RD1_ARROW = 'translate(0.5 7.5) rotate(0)';
const E4_ARROW = 'translate(4.5 6.5) rotate(-90)';
const KF1_ARROW = 'translate(4.5 7.5) rotate(0)';

it.each([
  ['white', 'e4', 'translate(4.5 6.5) rotate(-90)'],
  ['black', 'e4', 'translate(3.5 1.5) rotate(90)'],
  ['white', 'Rd1', 'translate(0.5 7.5) rotate(0)'],
  ['black', 'Rd1', 'translate(7.5 0.5) rotate(180)'],
] as const)('from the %s side, points along %s', (orientation, san, placed) => {
  const [arrow] = renderArrows({ lines: [scoredLine(san)], orientation });

  expect(arrow).toHaveAttribute('transform', placed);
});

it('paints the best move last, and much worse ones fainter', () => {
  const arrows = renderArrows({
    lines: [
      scoredLine('Rd1', 50),
      scoredLine('e4', 50),
      scoredLine('Kf1', -300),
    ],
  });

  expect(attributes(arrows, 'transform')).toEqual([
    KF1_ARROW,
    E4_ARROW,
    RD1_ARROW,
  ]);
  expect(attributes(arrows, 'opacity')).toEqual(['0.3', '0.95', '0.95']);
});

it('paints the hovered arrow over the rest, no stronger than before', () => {
  const lines = [
    scoredLine('Rd1', 50),
    scoredLine('e4', 50),
    scoredLine('Kf1', -300),
  ];

  const arrows = renderArrows({ lines, hoveredLine: 2 });

  expect(attributes(arrows, 'transform')).toEqual([
    E4_ARROW,
    RD1_ARROW,
    KF1_ARROW,
  ]);
  expect(attributes(arrows, 'opacity')).toEqual(['0.95', '0.95', '0.3']);
  expect(attributes(arrows, 'class')).toEqual([
    null,
    null,
    'move-arrows-hovered',
  ]);
});

it('draws nothing for a move the position does not allow', () => {
  expect(renderArrows({ lines: [scoredLine('Qh5')] })).toEqual([]);
});
