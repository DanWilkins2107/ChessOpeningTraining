import { Skeleton } from '../../../../../../../../../../../../shared/Skeleton/Skeleton';
import { PLACEHOLDER_ROWS } from './BookRowsLoading.constants';
import './BookRowsLoading.css';

export function BookRowsLoading() {
  return (
    <tr>
      <td colSpan={4}>
        <div
          role="status"
          aria-label="Loading book moves"
          className="book-rows-loading"
        >
          {Array.from({ length: PLACEHOLDER_ROWS }, (_, row) => (
            <Skeleton key={row} className="book-rows-loading-row" />
          ))}
        </div>
      </td>
    </tr>
  );
}
