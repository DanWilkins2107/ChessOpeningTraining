import { Board } from '../../../../../elements/Board/Board';
import { linePosition } from '../../../../../shared/linePosition/linePosition';
import { PIECES } from '../../../../../shared/pieces/pieces.constants';
import { Side } from '../../../../../shared/Side/Side';
import { useSteps } from './useSteps';

const LINE = 'e4 e5 Nf3 Nc6 Bc4'.split(' ');
const POSITIONS = [0, 1, 2, 3, 4, 5].map((ply) =>
  linePosition(LINE.slice(0, ply)),
);

const FIRST_MOVES = [
  ...'abcdefgh'.split('').flatMap((f) => [`${f}2${f}4`, `${f}2${f}3`]),
  ...['b1a3', 'b1c3', 'g1f3', 'g1h3'],
];

const NOTES = {
  start: {
    piece: undefined,
    title: 'possible first moves',
    text: 'Which one would you play?',
  },
  pawn: {
    piece: 'P',
    title: 'Pawn to the middle',
    text: 'It takes up space, and lets your bishop and queen out.',
  },
  knight: {
    piece: 'N',
    title: 'Then a knight',
    text: 'It joins the game, and attacks their pawn.',
  },
  bishop: {
    piece: 'B',
    title: 'Then a bishop',
    text: 'It aims at their king, and yours can soon castle to safety.',
  },
  done: {
    piece: 'K',
    title: 'That’s an opening',
    text: 'Three moves, each with a reason. Now you play it from memory.',
  },
};

type Step = {
  ply: number;
  arrow?: string;
  note: keyof typeof NOTES;
  hold: number;
};
const STEPS: Step[] = [
  { ply: 0, note: 'start', hold: 3400 },
  { ply: 0, arrow: 'e2e4', note: 'pawn', hold: 1700 },
  { ply: 1, note: 'pawn', hold: 2400 },
  { ply: 2, note: 'pawn', hold: 1100 },
  { ply: 2, arrow: 'g1f3', note: 'knight', hold: 1700 },
  { ply: 3, note: 'knight', hold: 2000 },
  { ply: 4, note: 'knight', hold: 1100 },
  { ply: 4, arrow: 'f1c4', note: 'bishop', hold: 1700 },
  { ply: 5, note: 'bishop', hold: 2600 },
  { ply: 5, note: 'done', hold: 4500 },
];
const HOLDS = STEPS.map((step) => step.hold);

function Arrow({ move, shown }: { move: string; shown: boolean }) {
  const [x1, y1, x2, y2] = [0, 1, 2, 3].map((i) =>
    i % 2 === 0 ? move.charCodeAt(i) - 96.5 : 8.5 - Number(move[i]),
  );
  const angle = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
  const length = Math.hypot(x2 - x1, y2 - y1);
  return (
    <g transform={`translate(${x1} ${y1}) rotate(${angle})`} data-shown={shown}>
      <path d={`M.3 0H${length - 0.2}`} />
      <path d={`m${length - 0.22}-.2 .34.2-.34.2z`} />
    </g>
  );
}

export function FirstMovesDemo() {
  const { ply, arrow, note } = STEPS[useSteps(HOLDS, STEPS.length - 1)];
  const { piece, title, text } = NOTES[note];
  return (
    <figure className="why-demo why-first">
      <Board
        position={POSITIONS[ply]}
        orientation={Side.White}
        animatePieces
        showMoveHints={false}
      >
        <svg className="why-first-arrows" viewBox="0 0 8 8" aria-hidden="true">
          {FIRST_MOVES.map((move) => (
            <Arrow key={move} move={move} shown={note === 'start'} />
          ))}
          {arrow && (
            <g className="why-first-pick">
              <Arrow move={arrow} shown />
            </g>
          )}
        </svg>
      </Board>
      <figcaption key={note}>
        {piece ? (
          <img src={PIECES[piece].image} alt="" />
        ) : (
          <span className="why-first-count">20</span>
        )}
        <p>
          <b>{title}</b>
          {text}
        </p>
      </figcaption>
    </figure>
  );
}
