import './PlayedMoves.css';

type PlayedMovesProps = { moves: string[] };

export function PlayedMoves({ moves }: PlayedMovesProps) {
  const whiteMoves = moves.filter((_, ply) => ply % 2 === 0);

  return (
    <ol aria-label="Moves so far" className="played-moves">
      {whiteMoves.map((white, i) => (
        <li key={i} className="played-moves-row">
          <span className="played-moves-number">{i + 1}.</span>
          <span>{white}</span>
          <span>{moves[i * 2 + 1]}</span>
        </li>
      ))}
    </ol>
  );
}
