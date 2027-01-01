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
    'In the Italian Game, the pawn attacks the bishop and the e5 pawn at once.',
    'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4',
    'd4',
    ['c5', 'e5'],
  ),
  lesson(
    'Punish Mistakes',
    'The bishop gives itself up to drag the king out.',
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
          You know your opening lines. But when your opponent plays something
          unexpected, can you spot a winning tactic or find a new plan?
        </p>
        <p>
          With ChessTrees, you practise against different replies and learn when
          to sacrifice a bishop to draw the king out or push a pawn to create a
          weakness in the middlegame.
        </p>
      </div>
      <PatternsDemo patterns={LESSONS} />
    </div>
  );
}
