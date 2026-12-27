import { Side } from '../../../../../shared/Side/Side';
import { LineBoard } from './LineBoard';
import { useSteps } from './useSteps';

const TRAP = 'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5';
const FALLS = 'Nxd5 Nxf7 Kxf7 Qf3+'.split(' ');
const ANSWERS = 'Na5 Bb5+ c6 dxc6 bxc6'.split(' ');

const played = (moves: string[]) =>
  moves.map((_, i) => ({
    line: [TRAP, ...moves.slice(0, i + 1)].join(' '),
    hold: i === moves.length - 1 ? 3800 : 1300,
  }));

const STEPS = [
  { line: TRAP, hold: 1800, way: 'falls' },
  ...played(FALLS).map((step) => ({ ...step, way: 'falls' })),
  { line: TRAP, hold: 1800, way: 'answers' },
  ...played(ANSWERS).map((step) => ({ ...step, way: 'answers' })),
];
const HOLDS = STEPS.map((step) => step.hold);

export function TrapDemo() {
  const { line, way } = STEPS[useSteps(HOLDS, STEPS.length - 1)];
  return (
    <figure className="why-demo">
      <LineBoard line={line} side={Side.Black} />
      <figcaption className="why-ways">
        <p data-now={way === 'falls'} data-way="falls">
          <b>5…Nxd5</b> Looks natural. Then 6.Nxf7 drags your king out.
        </p>
        <p data-now={way === 'answers'} data-way="answers">
          <b>5…Na5</b> Hits the bishop first. Your king stays put.
        </p>
      </figcaption>
    </figure>
  );
}
