import { PanelEmptyState } from '../PanelEmptyState/PanelEmptyState';
import './BookPanel.css';

// Prototype: stubbed book data, keyed by the line played so far
type BookMove = {
  san: string;
  games: number;
  white: number;
  draws: number;
  black: number;
};

const STUB: Record<string, BookMove[]> = {
  '': [
    { san: 'e4', games: 4_812_340, white: 50, draws: 5, black: 45 },
    { san: 'd4', games: 3_401_225, white: 51, draws: 6, black: 43 },
    { san: 'Nf3', games: 812_004, white: 50, draws: 7, black: 43 },
    { san: 'c4', games: 540_118, white: 52, draws: 6, black: 42 },
    { san: 'e3', games: 98_312, white: 46, draws: 5, black: 49 },
    { san: 'g3', games: 61_870, white: 49, draws: 6, black: 45 },
  ],
  e4: [
    { san: 'c5', games: 1_502_311, white: 49, draws: 5, black: 46 },
    { san: 'e5', games: 1_201_884, white: 51, draws: 5, black: 44 },
    { san: 'e6', games: 512_090, white: 52, draws: 5, black: 43 },
    { san: 'c6', games: 401_552, white: 51, draws: 6, black: 43 },
    { san: 'd5', games: 298_771, white: 54, draws: 4, black: 42 },
    { san: 'Nc6', games: 61_002, white: 55, draws: 4, black: 41 },
  ],
  'e4 e5': [
    { san: 'Nf3', games: 980_213, white: 51, draws: 5, black: 44 },
    { san: 'Bc4', games: 120_440, white: 50, draws: 4, black: 46 },
    { san: 'Nc3', games: 61_318, white: 50, draws: 5, black: 45 },
    { san: 'd4', games: 40_112, white: 49, draws: 4, black: 47 },
    { san: 'f4', games: 22_875, white: 47, draws: 3, black: 50 },
  ],
  'e4 e5 Nf3': [
    { san: 'Nc6', games: 812_337, white: 51, draws: 5, black: 44 },
    { san: 'Nf6', games: 101_220, white: 50, draws: 7, black: 43 },
    { san: 'd6', games: 52_418, white: 55, draws: 4, black: 41 },
  ],
  d4: [
    { san: 'd5', games: 1_401_331, white: 51, draws: 6, black: 43 },
    { san: 'Nf6', games: 1_300_214, white: 50, draws: 6, black: 44 },
    { san: 'e6', games: 201_093, white: 52, draws: 5, black: 43 },
    { san: 'f5', games: 60_010, white: 53, draws: 4, black: 43 },
  ],
};

const fmt = new Intl.NumberFormat('en-GB', {
  notation: 'compact',
  maximumFractionDigits: 1,
});

export function BookPanel({
  line,
  onPlay,
}: {
  line: string[];
  onPlay: (san: string) => void;
}) {
  const moves = STUB[line.join(' ')];
  if (!moves) {
    return (
      <PanelEmptyState
        title="No book moves"
        hint="This position isn't in the opening book."
      />
    );
  }
  const total = moves.reduce((sum, m) => sum + m.games, 0);
  return (
    <table className="book-panel">
      <thead>
        <tr>
          <th scope="col">Move</th>
          <th scope="col">Games</th>
          <th scope="col" className="book-panel-result-head">
            White / Draw / Black
          </th>
        </tr>
      </thead>
      <tbody>
        {moves.map((m) => (
          <tr
            key={m.san}
            className="book-panel-row"
            onClick={() => onPlay(m.san)}
          >
            <td>
              <button
                type="button"
                className="book-panel-move"
                onClick={(e) => {
                  e.stopPropagation();
                  onPlay(m.san);
                }}
              >
                {m.san}
              </button>
            </td>
            <td className="book-panel-games">
              <span>{fmt.format(m.games)}</span>
              <span className="book-panel-share">
                {Math.round((m.games / total) * 100)}%
              </span>
            </td>
            <td>
              <div
                className="book-panel-bar"
                aria-label={`White ${m.white}%, draw ${m.draws}%, black ${m.black}%`}
              >
                <span
                  className="book-panel-white"
                  style={{ flexBasis: `${m.white}%` }}
                >
                  {m.white}%
                </span>
                <span
                  className="book-panel-draw"
                  style={{ flexBasis: `${m.draws}%` }}
                >
                  {m.draws >= 8 ? `${m.draws}%` : ''}
                </span>
                <span
                  className="book-panel-black"
                  style={{ flexBasis: `${m.black}%` }}
                >
                  {m.black}%
                </span>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
