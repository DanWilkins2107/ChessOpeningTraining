import { Side } from '../../../../../shared/Side/Side';
import { LineBoard } from './LineBoard';
import { useSteps } from './useSteps';

const OPENING = 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3'.split(' ');
const GAMES = [
  'd6 O-O O-O Re1 a6 Bb3 Ba7 h3 h6 Nbd2 Re8 Nf1 Be6',
  'O-O O-O d5 exd5 Nxd5 Re1 Bg4 Nbd2 Nb6 Bb5 Bd6 h3 Bh5',
  'a6 a4 Ba7 O-O d6 Nbd2 O-O h3 Ne7 Re1 Ng6 d4 c6',
].map((rest) => [...OPENING, ...rest.split(' ')]);

const STEPS = GAMES.flatMap((moves, game) =>
  [0, ...moves.map((_, i) => i + 1)].map((ply) => ({ game, ply })),
);
const HOLDS = STEPS.map(({ game, ply }) => {
  if (ply === GAMES[game].length)
    return game === GAMES.length - 1 ? 4000 : 1500;
  if (ply === OPENING.length) return 1100;
  return ply < OPENING.length ? 550 : 380;
});

export function SameStartDemo() {
  const { game, ply } = STEPS[useSteps(HOLDS, STEPS.length - 1)];
  // White's moves only: those are the ones you play.
  const yours = (row: number, from: number, to: number) =>
    GAMES[row].map(
      (san, i) =>
        i % 2 === 0 &&
        i >= from &&
        i < to && (
          <i key={i} data-played={row < game || (row === game && i < ply)}>
            {san}
          </i>
        ),
    );
  return (
    <figure className="why-demo">
      <LineBoard line={GAMES[game].slice(0, ply).join(' ')} side={Side.White} />
      <figcaption>
        <ul className="why-games">
          <li className="why-games-heads">
            <span className="why-games-start">Same start</span>
            <span>Different game</span>
          </li>
          {GAMES.map((moves, row) => (
            <li key={row} data-shown={row <= game}>
              <span className="why-games-start">
                {yours(row, 0, OPENING.length)}
              </span>
              <span className="why-games-rest">
                {yours(row, OPENING.length, moves.length)}
              </span>
            </li>
          ))}
        </ul>
      </figcaption>
    </figure>
  );
}
