import { linePosition } from '../../../../shared/linePosition/linePosition';
import { PatternsDemo } from '../WhyNewToChess/elements/PatternsDemo/PatternsDemo';
import type { Pattern } from '../WhyNewToChess/elements/PatternsDemo/elements/patterns/patterns.constants';
import '../WhyNewToChess/WhyNewToChess.css';

const lesson = (
  name: string,
  text: string,
  line: string,
  movedTo: string,
  attackedSquares: string[],
): Pattern => {
  const moves = line.split(' ');
  return {
    name,
    text,
    before: linePosition(moves.slice(0, -1)),
    after: linePosition(moves),
    movedTo,
    attackedSquares,
  };
};

const LESSONS = [
  lesson(
    'Remember Your Lines',
    'Against the Najdorf, the bishop attacks the knight that guards d5.',
    'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bg5',
    'g5',
    ['f6'],
  ),
  lesson(
    'Punish Mistakes',
    'In the Petroff, the knight uncovers a check and wins the queen.',
    'e4 e5 Nf3 Nf6 Nxe5 Nxe4 Qe2 Nf6 Nc6+',
    'c6',
    ['d8'],
  ),
  lesson(
    'Know Your Plans',
    'In the Queen’s Gambit, the pawn attacks c6 to leave Black a weakness.',
    'd4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 Be7 e3 O-O Bd3 Nbd7 Nf3 Re8 Qc2 c6 O-O Nf8 Rab1 a5 a3 Be6 b4 axb4 axb4 Rc8 b5',
    'b5',
    ['c6'],
  ),
];

export function Why1500Plus() {
  return (
    <div className="why-new-to-chess">
      <div className="why-new-to-chess-text">
        <h2>Why use ChessTrees?</h2>
        <p>
          You already know your openings. The hard part is remembering every
          line when it finally comes up in a game.
        </p>
        <p>
          Using ChessTrees, you&rsquo;ll be able to build your whole repertoire
          in one place, and train it so your lines stay sharp over time.
        </p>
      </div>
      <PatternsDemo patterns={LESSONS} />
    </div>
  );
}
