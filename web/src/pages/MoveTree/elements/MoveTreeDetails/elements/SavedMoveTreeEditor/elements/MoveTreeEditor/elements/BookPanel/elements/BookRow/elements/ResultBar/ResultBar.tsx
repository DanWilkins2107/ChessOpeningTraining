import type { BookMove } from '../../../../../../shared/BookMove/BookMove';
import { gamesOf } from '../../../../shared/gamesOf/gamesOf';
import { percentOf } from '../../shared/percentOf/percentOf';
import './ResultBar.css';

// A narrower slice has no room for its percentage
const MIN_LABELLED_PERCENT = 8;

export function ResultBar({ move }: { move: BookMove }) {
  const total = gamesOf(move);
  const slices = [
    { result: 'White', className: 'result-bar-white', games: move.white },
    { result: 'draw', className: 'result-bar-draw', games: move.draws },
    { result: 'black', className: 'result-bar-black', games: move.black },
  ].map((slice) => ({ ...slice, percent: percentOf(slice.games, total) }));

  return (
    <div
      className="result-bar"
      role="img"
      aria-label={slices
        .map(({ result, percent }) => `${result} ${percent}%`)
        .join(', ')}
    >
      {slices.map(({ result, className, games, percent }) => (
        <span key={result} className={className} style={{ flexGrow: games }}>
          {percent >= MIN_LABELLED_PERCENT && `${percent}%`}
        </span>
      ))}
    </div>
  );
}
