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
    'In the Stoltz Attack, the bishop gives itself up to drag the king out.',
    'e4 c5 c3 Nf6 e5 Nd5 Nf3 d6 Bb5+ Bd7 Bc4 Nb6 Bxf7+',
    'f7',
    ['e8'],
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
          When your openings become more complex, it&rsquo;s hard to remember
          what move applies to what response from your opponent.
        </p>
        <p>
          ChessTrees deals with this by training you both against your own
          responses but also against what your opponent is going to play, so you
          have a clear picture of what is in your preparation and what
          isn&rsquo;t.
        </p>
      </div>
      <PatternsDemo patterns={LESSONS} />
    </div>
  );
}
