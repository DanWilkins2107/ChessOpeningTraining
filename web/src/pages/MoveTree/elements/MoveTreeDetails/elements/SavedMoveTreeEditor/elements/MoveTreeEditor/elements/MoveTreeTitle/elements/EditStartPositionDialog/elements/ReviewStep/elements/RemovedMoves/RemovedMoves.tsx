import './RemovedMoves.css';

type RemovedMovesProps = {
  // Each move that can't be played, with the lines that go with it.
  removedMoves: { move: string; lines: string[] }[];
};

export function RemovedMoves({ removedMoves }: RemovedMovesProps) {
  return (
    <>
      {removedMoves.map(({ move, lines }) => (
        <div key={lines[0]} className="removed-moves">
          <p>
            Lines with <strong>{move}</strong> can’t be played from the new
            position.
          </p>
          <ul className="removed-moves-lines">
            {lines.map((line) => (
              <li key={line} className="removed-moves-line">
                {line}
              </li>
            ))}
          </ul>
        </div>
      ))}
      <p>This can’t be undone.</p>
    </>
  );
}
