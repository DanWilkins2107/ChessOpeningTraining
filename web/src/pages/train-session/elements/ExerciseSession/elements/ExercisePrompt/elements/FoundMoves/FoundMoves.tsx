import type { TrainedMove } from '../../../../../../../../shared/TrainedMove/TrainedMove';
import './FoundMoves.css';

type FoundMovesProps = { results: TrainedMove[]; left: number };

export function FoundMoves({ results, left }: FoundMovesProps) {
  return (
    <ul className="found-moves" aria-label="Moves in this split">
      {results.map(({ path, correct }) => (
        <li
          key={path.join(' ')}
          className="found-move"
          data-state={correct ? 'right' : 'missed'}
        >
          {!correct && (
            <>
              <span role="img" aria-label="missed">
                ✗
              </span>{' '}
            </>
          )}
          {path.at(-1)}
        </li>
      ))}
      {Array.from({ length: left }, (_, i) => (
        <li key={i} className="found-move" data-state="left">
          ?
        </li>
      ))}
    </ul>
  );
}
