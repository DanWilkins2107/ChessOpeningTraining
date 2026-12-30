import './FoundMoves.css';

type FoundMovesProps = {
  results: { path: string[]; correct?: boolean }[];
  left: number;
};

export function FoundMoves({ results, left }: FoundMovesProps) {
  return (
    <ul className="found-moves" aria-label="Moves in this split">
      {results.map(({ path, correct }) => (
        <li
          key={path.join(' ')}
          className="found-move"
          data-state={
            correct === undefined ? 'found' : correct ? 'right' : 'missed'
          }
        >
          {path.at(-1)}
          {correct === false && (
            <span className="found-move-note"> missed</span>
          )}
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
