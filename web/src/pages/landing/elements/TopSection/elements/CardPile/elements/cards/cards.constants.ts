import { linePosition } from '../../../../../../../../shared/linePosition/linePosition';
import { Side } from '../../../../../../../../shared/Side/Side';

const YOUR_MOVE = 'What’s your move in this position?';
const OPPONENTS_MOVE = 'What’s your opponent’s move in this position?';

const card = (
  question: string,
  side: Side,
  moves: string[],
  answer: string,
) => ({
  question,
  side,
  askedPosition: linePosition(moves),
  answeredPosition: linePosition([...moves, answer]),
});

export const CARDS = [
  card(YOUR_MOVE, Side.White, ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5'], 'c3'),
  card(
    OPPONENTS_MOVE,
    Side.Black,
    ['e4', 'c6', 'd4', 'd5', 'Nc3', 'dxe4'],
    'Nxe4',
  ),
  card(YOUR_MOVE, Side.White, ['d4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6'], 'Bg5'),
];
