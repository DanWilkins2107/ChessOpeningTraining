import './FoundMoves.css';

type FoundMovesProps = {
  results: { path: string[]; correct: boolean }[];
  left: number;
};

export function FoundMoves({ results, left }: FoundMovesProps) {
  return (
    <ul className="found-moves" aria-label="Replies found">
      {results.map(({ path, correct }) => (
        <li
          key={path.join(' ')}
          className="found-move"
          data-state={correct ? 'right' : 'missed'}
        >
          {path[path.length - 1]}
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
