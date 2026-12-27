import { linePosition } from '../../../../../shared/linePosition/linePosition';
import { PIECES } from '../../../../../shared/pieces/pieces.constants';
import { useSteps } from './useSteps';

const LINES = [
  ['Najdorf', 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6'],
  ['Marshall', 'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 O-O c3 d5'],
  ['Winawer', 'e4 e6 d4 d5 Nc3 Bb4 e5 c5 a3 Bxc3+ bxc3'],
  ['Catalan', 'd4 Nf6 c4 e6 g3 d5 Bg2 Be7 Nf3 O-O O-O dxc4'],
  ['Grünfeld', 'd4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7'],
  ['Petroff', 'e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5'],
  ['Nimzo-Indian', 'd4 Nf6 c4 e6 Nc3 Bb4 e3 O-O Bd3 d5'],
  ['Alapin', 'e4 c5 c3 Nf6 e5 Nd5 d4 cxd4 Nf3 Nc6'],
  ['Slav', 'd4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5'],
  ['Berlin', 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5 Nf5'],
  ['King’s Indian', 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5'],
  ['Scandinavian', 'e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 c6'],
].map(([name, moves]) => ({
  name,
  squares: linePosition(moves.split(' '))
    .value.split(' ')[0]
    .replaceAll('/', '')
    .replace(/\d/g, (n) => ' '.repeat(Number(n)))
    .split(''),
}));

// The lines you slipped on, in the order training brings them back.
const SLIPPED = [5, 2, 7];
const HOLDS = [2200, 1300, 1300, 4200];

export function RepertoireDemo() {
  const fixed = useSteps(HOLDS, 0);
  const left = SLIPPED.length - fixed;
  return (
    <figure className="why-demo why-demo-wide">
      <ul className="why-repertoire">
        {LINES.map(({ name, squares }, i) => (
          <li key={name} data-slipped={SLIPPED.indexOf(i) >= fixed}>
            <span className="why-mini" aria-hidden="true">
              {squares.map((piece, square) => (
                <span
                  key={square}
                  data-dark={(Math.floor(square / 8) + square) % 2 === 1}
                >
                  {piece !== ' ' && <img src={PIECES[piece].image} alt="" />}
                </span>
              ))}
            </span>
            {name}
          </li>
        ))}
      </ul>
      <figcaption>
        <p className="why-note">
          {left > 0
            ? `12 lines. ${left} ${left === 1 ? 'needs' : 'need'} another look.`
            : '12 lines, all sharp.'}
        </p>
      </figcaption>
    </figure>
  );
}
