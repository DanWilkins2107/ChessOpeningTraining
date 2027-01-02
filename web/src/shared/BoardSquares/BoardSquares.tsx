import './BoardSquares.css';
import type { PlacedPiece } from '../placedPiece/placedPiece';
import { useRovingFocus } from './elements/useRovingFocus/useRovingFocus';
import { squareHint } from './elements/squareHint/squareHint';
import { squareLabel } from './elements/squareLabel/squareLabel';
import { squareShade } from './elements/squareShade/squareShade';

type BoardSquaresProps = {
  files: string[];
  ranks: number[];
  pieces: PlacedPiece[];
  selected?: string;
  targets?: string[];
  showHints: boolean;
  // Keeps a touch that starts on a piece from scrolling the page instead.
  draggablePieces?: boolean;
  onSquareClick?: (square: string) => void;
};

export function BoardSquares({
  files,
  ranks,
  pieces,
  selected,
  targets,
  showHints,
  draggablePieces = false,
  onSquareClick,
}: BoardSquaresProps) {
  const placement = new Map(pieces.map(({ square, piece }) => [square, piece]));
  const { grid, focusProps } = useRovingFocus(`${files[0]}${ranks[0]}`);
  const hints = showHints ? { selected, targets } : {};
  const shadeClasses = {
    dark: 'board-square-dark',
    light: 'board-square-light',
  };
  const hintClasses = {
    selected: 'board-square-selected',
    capture: 'board-square-capture',
    target: 'board-square-target',
    none: undefined,
  };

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
                className={[
                  'board-square',
                  shadeClasses[squareShade(file, rank)],
                  piece !== undefined &&
                    draggablePieces &&
                    'board-square-draggable',
                  hintClasses[
                    squareHint(
                      square,
                      piece !== undefined,
                      hints.selected,
                      hints.targets,
                    )
                  ],
                ]
                  .filter(Boolean)
                  .join(' ')}
                aria-selected={onSquareClick && square === selected}
                onClick={onSquareClick && (() => onSquareClick(square))}
                tabIndex={focus.tabIndex}
                onFocus={focus.onFocus}
                onKeyDown={focus.onKeyDown}
              >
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
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
