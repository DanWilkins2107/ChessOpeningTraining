import { boardAxes } from '../../../../../../shared/boardAxes/boardAxes';
import { readPlacement } from '../../../../../../shared/readPlacement/readPlacement';
import type { Side } from '../../../../../../shared/Side/Side';
import { DARK_SQUARES } from './BoardPicture.constants';
import './BoardPicture.css';

type BoardPictureProps = { placement: string; side: Side };

// A still picture of a position. Far lighter than a `Board`, so a page can show
// many at once.
export function BoardPicture({ placement, side }: BoardPictureProps) {
  const { files, ranks } = boardAxes(side);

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
          x={files.indexOf(square[0])}
          y={ranks.indexOf(Number(square[1]))}
          width={1}
          height={1}
        />
      ))}
    </svg>
  );
}
