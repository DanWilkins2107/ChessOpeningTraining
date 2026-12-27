import './EdgeCoordinates.css';

type EdgeCoordinatesProps = {
  file: string;
  rank: number;
  row: number;
  column: number;
};

export function EdgeCoordinates({
  file,
  rank,
  row,
  column,
}: EdgeCoordinatesProps) {
  return (
    <>
      {column === 0 && (
        <span aria-hidden className="board-rank">
          {rank}
        </span>
      )}
      {row === 7 && (
        <span aria-hidden className="board-file">
          {file}
        </span>
      )}
    </>
  );
}
