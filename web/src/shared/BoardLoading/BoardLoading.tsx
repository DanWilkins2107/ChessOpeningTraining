import { preload } from 'react-dom';
import { PIECES } from '../pieces/pieces.constants';
import { Spinner } from './elements/Spinner/Spinner';
import './BoardLoading.css';

export function BoardLoading() {
  // So the pieces appear with the board, not a round trip after it.
  for (const { image } of Object.values(PIECES)) {
    preload(image, { as: 'image' });
  }

  return (
    <div className="board-loading">
      <Spinner label="Loading board" />
    </div>
  );
}
