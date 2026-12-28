import { FILES } from '../../../../../../shared/files/files.constants';
import { readPlacement } from '../../../../../../shared/readPlacement/readPlacement';
import { Side } from '../../../../../../shared/Side/Side';
import './BoardPicture.css';

// Every other file and every other rank. Filled even-odd, the squares where they
// cross stay light, which leaves a chessboard.
const DARK_SQUARES = [1, 3, 5, 7]
  .map((i) => `M${i} 0h1v8h-1zM0 ${i}h8v1h-8z`)
  .join('');

type BoardPictureProps = { placement: string; side: Side };

// A still picture of a position. Far lighter than a `Board`, so a page can show
// many at once.
export function BoardPicture({ placement, side }: BoardPictureProps) {
  const fromSide = (index: number) => (side === Side.White ? index : 7 - index);

  return (
    <svg className="board-picture" viewBox="0 0 8 8">
      <path
        d={DARK_SQUARES}
        fillRule="evenodd"
        shapeRendering="crispEdges"
        className="board-picture-dark"
      />
      {[...readPlacement(placement)].map(([square, { image }]) => (
        <image
          key={square}
          href={image}
          x={fromSide(FILES.indexOf(square[0]))}
          y={fromSide(8 - Number(square[1]))}
          width={1}
          height={1}
        />
      ))}
    </svg>
  );
}
