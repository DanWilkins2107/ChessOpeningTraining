import './BoardSquares.css';
import { FILES } from '../../../../../../shared/files/files.constants';
import type { PlacedPiece } from '../../shared/placedPiece/placedPiece';
import { useRovingFocus } from './elements/useRovingFocus/useRovingFocus';

type BoardSquaresProps = {
  files: string[];
  ranks: number[];
  pieces: PlacedPiece[];
  selected?: string;
  targets?: string[];
  showHints: boolean;
  hideCoordinates?: boolean;
  onSquareClick?: (square: string) => void;
};

function hintClass(
  square: string,
  occupied: boolean,
  selected?: string,
  targets?: string[],
) {
  if (square === selected) return 'board-square-selected';
  if (!targets?.includes(square)) return undefined;
  return occupied ? 'board-square-capture' : 'board-square-target';
}

const squareLabel = (square: string, piece?: PlacedPiece['piece']) =>
  piece === undefined ? square : `${square}, ${piece.name}`;

function squareClass(file: string, rank: number, hint?: string) {
  const shade =
    (FILES.indexOf(file) + rank) % 2 === 1
      ? 'board-square-dark'
      : 'board-square-light';
  return ['board-square', shade, hint].filter(Boolean).join(' ');
}

type EdgeCoordinatesProps = {
  file: string;
  rank: number;
  row: number;
  column: number;
};

function EdgeCoordinates({ file, rank, row, column }: EdgeCoordinatesProps) {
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

export function BoardSquares({
  files,
  ranks,
  pieces,
  selected,
  targets,
  showHints,
  hideCoordinates,
  onSquareClick,
}: BoardSquaresProps) {
  const placement = new Map(pieces.map(({ square, piece }) => [square, piece]));
  const { grid, focusProps } = useRovingFocus(`${files[0]}${ranks[0]}`);
  const hints = showHints ? { selected, targets } : {};

  return (
    <div ref={grid} role="grid" aria-label="Chess board" className="board-grid">
      {ranks.map((rank, row) => (
        <div role="row" key={rank} className="board-row">
          {files.map((file, column) => {
            const square = `${file}${rank}`;
            const piece = placement.get(square);
            const focus: Partial<ReturnType<typeof focusProps>> = onSquareClick
              ? focusProps(square, row, column)
              : {};
            return (
              <div
                role="gridcell"
                key={file}
                aria-label={squareLabel(square, piece)}
                className={squareClass(
                  file,
                  rank,
                  hintClass(
                    square,
                    piece !== undefined,
                    hints.selected,
                    hints.targets,
                  ),
                )}
                aria-selected={onSquareClick && square === selected}
                onClick={onSquareClick && (() => onSquareClick(square))}
                tabIndex={focus.tabIndex}
                onFocus={focus.onFocus}
                onKeyDown={focus.onKeyDown}
              >
                {!hideCoordinates && (
                  <EdgeCoordinates
                    file={file}
                    rank={rank}
                    row={row}
                    column={column}
                  />
                )}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
