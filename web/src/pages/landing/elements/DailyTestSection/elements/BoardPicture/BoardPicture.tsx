import { FILES } from '../../../../../../shared/files/files.constants';
import { readPlacement } from '../../../../../../shared/readPlacement/readPlacement';
import { Side } from '../../../../../../shared/Side/Side';
import './BoardPicture.css';

type BoardPictureProps = { placement: string; side: Side };

// A still picture of a position. Far lighter than a `Board`, so a page can show
// many at once.
export function BoardPicture({ placement, side }: BoardPictureProps) {
  const fromSide = (index: number) => (side === Side.White ? index : 7 - index);

  return (
    <svg className="board-picture" viewBox="0 0 8 8">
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
